import { createHash } from 'node:crypto';
import { once } from 'node:events';
import { readFileSync } from 'node:fs';
import { STATUS_CODES } from 'node:http';
import { json } from 'node:stream/consumers';

export const halType = 'application/hal+json';
export const serviceLink =
  '</openapi.json>; rel="service-desc"; type="application/json"';
const workspace = new URL('../.evidence/', import.meta.url);
const verbs = ['GET', 'POST', 'PATCH', 'PUT', 'DELETE'];

export function readContract(path, digest) {
  const bytes = readFileSync(new URL(path, workspace));
  if (
    digest &&
    digest !== `sha256:${createHash('sha256').update(bytes).digest('hex')}`
  )
    throw new Error(`Published asset digest differs: ${path}`);
  return JSON.parse(bytes);
}

export async function listen(server) {
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  return `http://127.0.0.1:${server.address().port}`;
}

export function close(server) {
  return new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
}

export function sendJson(res, status, body, headers = {}) {
  return res
    .writeHead(status, { 'content-type': 'application/json', ...headers })
    .end(JSON.stringify(body));
}

export function sendProblem(res, status, code, { field, failedRuleRef } = {}) {
  const title = STATUS_CODES[status];
  return sendJson(
    res,
    status,
    {
      type: `https://evidence.local/problems/${code}`,
      title,
      status,
      code,
      detail: title,
      instance: res.req.url.split('?')[0],
      ...(field !== undefined && {
        errors: [
          {
            pointer: `/${field.replaceAll('~', '~0').replaceAll('/', '~1')}`,
            code,
          },
        ],
      }),
      ...(failedRuleRef && { failedRuleRef }),
    },
    { 'content-type': 'application/problem+json' },
  );
}

const manifest = readContract('delivery/implementation/manifest.json');
const { openApi, shared, slices, planDigest } = manifest.data;
if (
  manifest.kind !== 'ImplementationManifest' ||
  openApi.file !== 'openapi.json' ||
  shared.domainResources.file !== 'domain-resources.json' ||
  !openApi.byteDigest ||
  !shared.domainResources.byteDigest
)
  throw new Error('Expected a published implementation manifest');
const spec = readContract('delivery/release/openapi.json', openApi.byteDigest);
const resources = readContract(
  'delivery/implementation/domain-resources.json',
  shared.domainResources.byteDigest,
);
if (
  !/^3\.1\.\d+$/.test(spec.openapi) ||
  resources.kind !== 'ImplementationDomainResources' ||
  resources.source.planDigest !== planDigest ||
  ['modelId', 'modelDigest', 'policyDigest'].some(
    (key) => resources.source[key] !== manifest.source[key],
  )
)
  throw new Error(
    'Published OpenAPI and domain resources must match the implementation manifest',
  );

export const interactions = readContract(
  'delivery/release/interaction-map.json',
);
const roleOperations = new Map(
  interactions.roles.map(({ roleRef, operations }) => [roleRef, operations]),
);
const rootLinks =
  spec.paths['/'].get.responses['200'].content[halType].example._links;
function templatePattern(path) {
  const parts = path
    .split('/')
    .map((part) =>
      part.startsWith('{')
        ? '[^/]+'
        : part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
    );
  return new RegExp(`^${parts.join('/')}$`);
}

const byPath = new Map();
const byId = new Map();
const readPolicies = new Map(
  resources.data.reads.map((read) => [read.routeId, read]),
);
for (const { contextRef, operations } of slices) {
  for (const address of operations) {
    const { path, method, operationId, routeId } = address;
    const contract = spec.paths[path]?.[method.toLowerCase()];
    const read = readPolicies.get(routeId);
    if (
      contract?.operationId !== operationId ||
      (read &&
        (read.operationId !== operationId || read.pointer !== address.pointer))
    )
      throw new Error(`Invalid published operation: ${method} ${path}`);
    if (!byPath.has(path)) byPath.set(path, new Map());
    byPath
      .get(path)
      .set(method, {
        ...address,
        contract,
        contextRef,
        roles: read?.allowedRoles ?? address.allowedRoles,
      });
    byId.set(routeId, address);
  }
}
const templates = [...byPath]
  .filter(([path]) => path.includes('{'))
  .map(([path, operations]) => [templatePattern(path), operations]);
const operationsFor = (path) =>
  byPath.get(path) ?? templates.find(([pattern]) => pattern.test(path))?.[1];
export const operationFor = (method, path) => operationsFor(path)?.get(method);

function schema(value) {
  return value.$ref
    ? spec.components.schemas[value.$ref.split('/').at(-1)]
    : value;
}
function collectionOf(path) {
  return (
    operationFor('GET', path)?.contract.parameters?.some(
      ({ name }) => name === 'limit',
    ) ?? false
  );
}
function pageParameters(req) {
  const { pathname, searchParams } = new URL(req.url, 'http://localhost');
  const {
    contract: { parameters, responses },
  } = operationFor('GET', pathname);
  const limits = parameters.find(({ name }) => name === 'limit').schema;
  const collection = schema(responses['200'].content[halType].schema);
  const [[rel, array]] = Object.entries(
    collection.properties._embedded.properties,
  );
  const fields = Object.keys(schema(array.items).properties);
  const integer = (name, fallback) => {
    const values = searchParams.getAll(name);
    if (!values.length) return fallback;
    return values.length === 1 && /^\d+$/.test(values[0])
      ? Number(values[0])
      : NaN;
  };
  const limit = integer('limit', limits.default);
  if (
    !Number.isSafeInteger(limit) ||
    limit < limits.minimum ||
    limit > limits.maximum
  )
    invalidPage();
  return { pathname, searchParams, rel, fields, limit };
}
function invalidPage() {
  throw Object.assign(new Error('Invalid pagination parameters'), {
    status: 400,
    code: 'request.malformed',
  });
}
function pageLinks(req, path, parameter) {
  return {
    self: { href: req.url },
    start: { href: '/' },
    curies: rootLinks.curies,
    search: { href: `${path}{?${parameter},limit}`, templated: true },
  };
}
function embedded(rel, fields, items) {
  return {
    [rel]: items.map((item) =>
      Object.fromEntries(
        fields
          .filter((key) => Object.hasOwn(item, key))
          .map((key) => [key, item[key]]),
      ),
    ),
  };
}
function sortById(items) {
  return items.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
}
function page(req, items) {
  const { pathname, searchParams, rel, fields, limit } = pageParameters(req);
  sortById(items);
  const cursors = searchParams.getAll('cursor');
  const token = (item) => Buffer.from(item.id).toString('base64url');
  const offset = cursors.length
    ? items.findIndex((item) => token(item) === cursors[0]) + 1
    : 0;
  if (cursors.length > 1 || (cursors.length && offset === 0)) invalidPage();
  const selected = items.slice(offset, offset + limit);
  const nextCursor =
    offset + limit < items.length ? token(selected.at(-1)) : null;
  const links = pageLinks(req, pathname, 'cursor');
  links.first = { href: `${pathname}?limit=${limit}` };
  if (nextCursor)
    links.next = { href: `${pathname}?cursor=${nextCursor}&limit=${limit}` };
  return {
    _links: links,
    _embedded: embedded(rel, fields, selected),
    nextCursor,
  };
}
export function locationFor(operation, path, id) {
  const canonical = byId.get(operation.canonicalReadRouteId);
  if (
    canonical?.method !== 'GET' ||
    canonical.entityRef !== operation.entityRef
  )
    throw new Error(`Missing canonical GET for ${operation.operationId}`);
  const values = path.split('/');
  const parameters = new Map();
  operation.path.split('/').forEach((part, index) => {
    if (part.startsWith('{')) parameters.set(part, values[index]);
  });
  return canonical.path.replace(
    /\{[^}]+\}/g,
    (key) => parameters.get(key) ?? encodeURIComponent(id),
  );
}

export function domainActions(links, actor, owner, occupied = () => false) {
  if (!actor) return;
  const self = links.self.href;
  const source = operationFor('GET', self)?.path;
  for (const { domainWrite, method, path, halRel } of roleOperations.get(
    actor.id,
  ) ?? []) {
    if (
      !domainWrite ||
      !halRel ||
      (owner !== actor.owner && domainWrite.ownerRoleRefs.includes(actor.id))
    )
      continue;
    const create = method === 'POST';
    if ((create ? path.slice(0, path.lastIndexOf('/')) : path) !== source)
      continue;
    const href = create ? self + path.slice(source.length) : self;
    if (create && occupied(href)) continue;
    const target = operationFor(method, href);
    if (target?.roles.includes(actor.id))
      links[halRel] = { href, title: target.contract.summary };
  }
}

export function httpSurface(context) {
  const inContext = (operation) =>
    operation && (!context || operation.contextRef === context);
  const routeFor = (method, path) => {
    const operation = operationFor(method, path);
    return inContext(operation) ? operation : undefined;
  };
  function prepare(req, res) {
    const path = req.url.split('?')[0];
    const discovery = path === '/' || path === '/openapi.json';
    const supported = discovery
      ? ['GET']
      : verbs.filter((method) => routeFor(method, path));
    if (!supported.length) {
      sendProblem(res, 404, 'route.missing');
      return false;
    }
    const methods = supported.includes('GET')
      ? ['GET', 'HEAD', ...supported.slice(1), 'OPTIONS']
      : [...supported, 'OPTIONS'];
    res.setHeader('Allow', methods.join(', '));
    if (!methods.includes(req.method)) {
      sendProblem(res, 405, 'route.methodNotAllowed');
      return false;
    }
    if (req.method === 'HEAD' || req.method === 'OPTIONS')
      res.setHeader('Link', serviceLink);
    if (req.method === 'OPTIONS') {
      res.writeHead(204).end();
      return false;
    }
    if (path === '/openapi.json') {
      sendJson(res, 200, spec);
      return false;
    }
    res.setHeader('Vary', 'Accept');
    const accept = (req.headers.accept ?? '*/*')
      .toLowerCase()
      .split(',')
      .map((value) => value.trim().split(/\s*;\s*/));
    const preferred = [halType, 'application/*', '*/*']
      .map((type) => accept.find(([name]) => name === type))
      .find(Boolean);
    if (
      !preferred ||
      !(
        Number(preferred.find((part) => part.startsWith('q='))?.slice(2) ?? 1) >
        0
      )
    ) {
      sendProblem(res, 406, 'request.notAcceptable');
      return false;
    }
    return true;
  }
  function root(res, role) {
    const links = Object.fromEntries(
      Object.entries(rootLinks).filter(([rel, { href }]) => {
        if (!rel.startsWith('ev:')) return true;
        const operation = routeFor(
          rel === `ev:${href.slice(1)}` ? 'GET' : 'POST',
          href,
        );
        return (
          operation &&
          (!operation.roles.length || operation.roles.includes(role))
        );
      }),
    );
    return sendJson(
      res,
      200,
      { _links: links },
      { 'content-type': halType, 'cache-control': 'private, no-store' },
    );
  }
  function decorate(links) {
    const self = links.self.href;
    const parent = self.slice(0, self.lastIndexOf('/'));
    links.start = { href: '/' };
    if (collectionOf(parent)) links.collection = { href: parent };
    for (const [rel, link] of Object.entries(links)) {
      if (
        !/^ev:(open|sign|propose|request|confirm|compensate|escalate)-/.test(
          rel,
        )
      )
        continue;
      const operation = routeFor('POST', link.href);
      if (operation) link.title = operation.contract.summary;
    }
    return links;
  }
  return {
    prepare,
    root,
    decorate,
    page,
    collectionOf,
    routeFor,
    seeds: resources.data.seeds,
  };
}

export async function readInput(
  req,
  field,
  validates = (value) => typeof value === 'string' && value.length > 0,
) {
  let body;
  try {
    body = await json(req);
  } catch {
    throw Object.assign(new Error('Invalid request JSON'), {
      status: 400,
      code: 'request.malformed',
    });
  }
  const properties = typeof field === 'string' ? { [field]: validates } : field;
  if (!body || typeof body !== 'object' || Array.isArray(body))
    reject(422, 'input.invalid');
  for (const key of Object.keys(body)) {
    if (!Object.hasOwn(properties, key))
      reject(422, 'input.forbiddenField', key);
  }
  for (const [key, validate] of Object.entries(properties)) {
    if (!validate(body[key])) reject(422, 'input.invalid', key);
  }
  return body;
}

export function reject(status, code, field) {
  throw Object.assign(new Error(code), { status, code, field });
}

export function journeyClock(req) {
  const clock = req.headers['x-evidence-asof'] ?? new Date().toISOString();
  if (!Number.isFinite(Date.parse(clock))) reject(422, 'input.invalid');
  return clock;
}

export function expires(clock, hours) {
  return new Date(Date.parse(clock) + hours * 3600000)
    .toISOString()
    .replace('.000Z', 'Z');
}

export function afford(links, role, method, path) {
  const target = operationFor(method, path);
  const operation = roleOperations
    .get(role)
    ?.find(({ operationId }) => operationId === target?.operationId);
  if (operation?.halRel)
    links[operation.halRel] = { href: path, title: target.contract.summary };
}

export function factLinks(path, extra) {
  return { self: { href: path }, curies: rootLinks.curies, ...extra };
}
