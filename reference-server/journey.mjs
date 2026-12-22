import { randomUUID } from 'node:crypto';
import { createServer } from 'node:http';
import {
  afford,
  expires,
  factLinks,
  halType,
  httpSurface,
  journeyClock,
  locationFor,
  operationFor,
  readInput,
  reject,
  sendJson,
  sendProblem,
} from './http.mjs';
import { actors, createPublishingHandler, publishing } from './server.mjs';

const requests = new Set([
  'subscription-payment',
  'access',
  'authorization',
  'transfer',
]);
const positiveAmount = (value) => Number.isSafeInteger(value) && value > 0;
const identifier = (value) => typeof value === 'string' && value.length > 0;
const link = (href) => ({ href });

export function createJourneyServer() {
  const publications = new Map();
  const servePublishing = createPublishingHandler(publications);
  const surface = httpSurface();
  const records = new Map();
  const positions = new Map();
  const receipts = new Map();
  const find = (path) => {
    const record = records.get(positions.get(path) ?? path);
    if (!record) reject(404, 'resource.missing');
    return record;
  };

  function render(record, role, reading) {
    const { kind, path, values, parent, completed } = record;
    const links = surface.decorate(factLinks(path));
    const write = (href) => {
      if (!positions.has(href)) afford(links, role, 'POST', href);
    };
    switch (kind) {
      case 'subscription':
        links['ev:party'] = [
          {
            href: parent.split('/').slice(0, 3).join('/'),
            name: 'party.publisher',
          },
        ];
        links['ev:subject'] = [{ href: parent, name: 'thing.column' }];
        for (const action of [
          'subscription-payment',
          'access',
          'discontinuation-refund',
        ])
          write(`${path}/${action}`);
        break;
      case 'mandate':
        for (const action of ['authorization', 'transfer'])
          write(`${path}/${action}`);
        break;
      case 'request': {
        links['ev:contract'] = link(parent.path);
        if (completed) {
          links['ev:confirmations'] = [
            { href: completed.path, name: `confirmation.${record.action}` },
          ];
          links['ev:result'] = link(completed.path);
        } else {
          write(`${record.entrance}/confirmation`);
        }
        if (reading)
          return {
            ...values,
            requestState: completed ? 'completed' : 'open',
            _links: links,
          };
        break;
      }
      case 'confirmation': {
        const { action, parent: contract } = parent;
        links['ev:request'] = [
          { href: parent.path, name: `request.${action}` },
        ];
        links['ev:contract'] = link(contract.path);
        if (action === 'authorization') write(`${contract.path}/transfer`);
        if (action === 'subscription-payment') {
          links['ev:capability-payment-proof'] = [
            { href: record.receipt.path, name: 'confirmation.transfer' },
          ];
          write(`${contract.path}/access`);
          write(`${contract.path}/discontinuation-refund`);
        }
        break;
      }
    }
    return { ...values, _links: links };
  }

  function create(res, operation, entrance, actor, definition) {
    const id = randomUUID();
    const path = locationFor(operation, entrance, id);
    const record = {
      ...definition,
      entrance,
      path,
      values: { id, ...definition.values },
    };
    records.set(path, record);
    if (definition.parent && definition.kind !== 'subscription')
      positions.set(entrance, path);
    if (definition.kind === 'confirmation') {
      definition.parent.completed = record;
      if (definition.parent.action === 'transfer')
        receipts.set(record.values.bill_id, record);
    }
    return sendJson(res, 201, render(record, actor.id, false), {
      'content-type': halType,
      location: path,
    });
  }

  return createServer(async (req, res) => {
    const path = req.url.split('?')[0];
    const method = req.method === 'HEAD' ? 'GET' : req.method;
    const operation = operationFor(method, path);
    if (
      path === '/' ||
      path === '/openapi.json' ||
      path === '/__reset' ||
      operation?.contextRef === publishing ||
      path === '/publishers' ||
      path.startsWith('/publishers/')
    ) {
      if (path === '/__reset' && method === 'POST') {
        records.clear();
        positions.clear();
        receipts.clear();
      }
      return servePublishing(req, res);
    }
    try {
      if (!surface.prepare(req, res)) return;
      const actor = actors.get(req.headers.authorization);
      if (!actor) reject(401, 'auth.unauthenticated');
      if (operation.roles.length && !operation.roles.includes(actor.id))
        reject(403, 'role.forbidden');
      if (method === 'GET')
        return sendJson(res, 200, render(find(path), actor.id, true), {
          'content-type': halType,
          'cache-control': 'private, no-cache',
          vary: 'Accept, Authorization',
        });
      const clock = journeyClock(req);
      if (path === '/subscriptions') {
        const terms = await readInput(req, {
          column_id: identifier,
          price_minor: positiveAmount,
        });
        const column = [...publications].find(
          ([href, values]) =>
            href.split('/').length === 5 &&
            values.id === terms.column_id &&
            values.status === 'published',
        );
        if (!column) reject(404, 'resource.missing');
        return create(res, operation, path, actor, {
          kind: 'subscription',
          parent: column[0],
          values: { ...terms, signed_at: clock },
        });
      }
      if (path === '/payment-mandates') {
        const terms = await readInput(req, {
          bill_id: identifier,
          amount_minor: positiveAmount,
        });
        const bill = find(`/subscription-payment-requests/${terms.bill_id}`);
        if (terms.amount_minor !== bill.values.amount_due_minor)
          reject(422, 'input.invalid', 'amount_minor');
        return create(res, operation, path, actor, {
          kind: 'mandate',
          values: { ...terms, signed_at: clock },
        });
      }

      const [, collection, id, action, confirmation] = path.split('/');
      if (
        !['subscriptions', 'payment-mandates'].includes(collection) ||
        !requests.has(action)
      )
        return sendProblem(res, 404, 'route.missing');
      await readInput(req, {});
      const contract = find(`/${collection}/${id}`);
      const requestPath = `${contract.path}/${action}`;
      if (!confirmation) {
        const prerequisite = {
          access: 'subscription-payment',
          transfer: 'authorization',
        }[action];
        const prerequisitePath =
          prerequisite && positions.get(`${contract.path}/${prerequisite}`);
        if (
          positions.has(requestPath) ||
          (prerequisite && !records.get(prerequisitePath)?.completed)
        )
          reject(409, 'state.conflict');
        const amount =
          action === 'subscription-payment'
            ? { amount_due_minor: contract.values.price_minor }
            : {};
        return create(res, operation, path, actor, {
          kind: 'request',
          action,
          parent: contract,
          values: {
            ...amount,
            started_at: clock,
            expired_at: expires(clock, 24),
          },
        });
      }
      const request = find(requestPath);
      if (
        request.completed ||
        Date.parse(clock) < Date.parse(request.values.started_at) ||
        Date.parse(clock) > Date.parse(request.values.expired_at)
      )
        reject(409, 'state.conflict');
      const values = { confirmed_at: clock };
      let receipt;
      if (action === 'access') values.column_id = contract.values.column_id;
      if (action === 'transfer') {
        values.bill_id = contract.values.bill_id;
        values.paid_minor = contract.values.amount_minor;
      }
      if (action === 'subscription-payment') {
        receipt = receipts.get(request.values.id);
        if (
          !receipt ||
          receipt.values.paid_minor !== request.values.amount_due_minor ||
          Date.parse(receipt.values.confirmed_at) <
            Date.parse(request.values.started_at) ||
          Date.parse(receipt.values.confirmed_at) > Date.parse(clock)
        )
          reject(409, 'state.conflict');
        values.paid_minor = receipt.values.paid_minor;
        values.receipt_id = receipt.values.id;
      }
      return create(res, operation, path, actor, {
        kind: 'confirmation',
        values,
        parent: request,
        receipt,
      });
    } catch (error) {
      if (!error.status) console.error(error);
      return sendProblem(
        res,
        error.status ?? 500,
        error.code ?? 'internal.error',
        { field: error.field },
      );
    }
  });
}
