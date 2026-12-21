import { createHash, randomUUID } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { json } from 'node:stream/consumers';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  ownershipRejectionContract,
  workspaceConfigSchema,
} from '../../../libs/evidence-schema/dist/index.js';
import {
  halType,
  httpSurface,
  sendJson,
  sendProblem,
  serviceLink,
} from '../../../tools/examples/hal-http.mjs';

const workspace = new URL('../', import.meta.url);
const read = (path) =>
  JSON.parse(readFileSync(new URL(`.evidence/${path}`, workspace), 'utf8'));
const { acceptance } = workspaceConfigSchema.parse(read('config.json'));
const ownershipRejection = ownershipRejectionContract(
  acceptance.ownership.rejectionStatus,
);
const roles = readdirSync(new URL('.evidence/model/entities/', workspace))
  .filter((file) => file.startsWith('role-party--'))
  .map((file) => read(`model/entities/${file}`));
export const publishing = roles.find(
  (role) => role.key === 'role.publisher-admin',
).contextRef;
const surface = httpSurface(fileURLToPath(workspace), [publishing]);
// Local test identities. The two roles share an owner within a slot.
const actors = new Map();
export const profiles = Object.fromEntries(
  ['primary', 'foreign'].map((owner) => [
    owner,
    Object.fromEntries(
      roles.map(({ id }) => {
        const token = `fixture-${owner}-${id}`;
        actors.set(`Bearer ${token}`, { owner, id });
        return [id, { token }];
      }),
    ),
  ]),
);
const tag = (id, revision) =>
  `"${createHash('sha256').update(`${id}/${revision}`).digest('hex')}"`;
const rootOf = (path) => path.split('/').slice(0, 3).join('/');
const parentOf = (path) => path.slice(0, path.lastIndexOf('/'));
const fields = {
  publishers: ['display_name'],
  columns: ['title', 'planned_chapters', 'status'],
  chapters: ['title', 'summary'],
};
const string = (value) => typeof value === 'string' && value.length > 0;
const seeds = new Map(
  surface.seeds.map(({ path, instanceId, values }) => {
    if (
      !path ||
      path.split('/').at(-1) !== instanceId ||
      values.id !== instanceId ||
      !surface.routeFor('GET', path)
    )
      throw new Error(`Invalid publisher seed: ${path}`);
    return [path, values];
  }),
);

export function createReferenceServer() {
  const records = new Map();
  const owners = new Map();
  const reset = () => {
    records.clear();
    owners.clear();
    for (const [path, values] of seeds) {
      records.set(path, values);
      owners.set(rootOf(path), { revision: 1, owner: 'primary' });
    }
  };
  reset();
  const represent = (path, values, actor) => {
    const data = {
      ...values,
      _links: surface.decorate({
        self: { href: path },
        curies: [
          {
            name: 'ev',
            href: 'https://evidence.local/rels/{rel}',
            templated: true,
          },
        ],
      }),
    };
    surface.domainActions(data._links, actor, owners.get(rootOf(path))?.owner);
    return data;
  };
  const entries = (path) =>
    [...records].filter(([key]) => parentOf(key) === path);
  return createServer(async (req, res) => {
    const fail = (status, code, failedRuleRef) =>
      sendProblem(res, status, code, { failedRuleRef });
    try {
      const path = req.url.split('?')[0];
      if (path === '/__reset' && req.method === 'POST') {
        reset();
        return sendJson(res, 200, { ok: true });
      }
      if (!surface.prepare(req, res)) return;
      const actor = actors.get(req.headers.authorization);
      if (!actor) return fail(401, 'auth.unauthenticated');
      if (path === '/') return surface.root(res, actor.id);
      const method = req.method === 'HEAD' ? 'GET' : req.method;
      const operation = surface.routeFor(method, path);
      if (operation.roles.length && !operation.roles.includes(actor.id))
        return fail(403, 'role.forbidden');
      const root = rootOf(path);
      const send = (status, body, etag, location) => {
        const headers = {
          'cache-control': ['GET', 'HEAD'].includes(req.method)
            ? 'private, no-cache'
            : 'no-store',
          vary: 'Accept, Authorization',
          etag,
        };
        if (location) headers.Location = location;
        if (status === 204) return res.writeHead(status, headers).end();
        if (
          ['GET', 'HEAD'].includes(req.method) &&
          ['*', etag].includes(req.headers['if-none-match'])
        )
          return res.writeHead(304, { ...headers, link: serviceLink }).end();
        res
          .writeHead(status, { ...headers, 'content-type': halType })
          .end(JSON.stringify(body));
      };
      if (['GET', 'HEAD'].includes(req.method)) {
        const collection = surface.collectionOf(path);
        if (
          collection
            ? path !== '/publishers' && !records.has(parentOf(path))
            : !records.has(path)
        )
          return fail(404, 'resource.missing');
        const body = collection
          ? surface.page(
              req,
              entries(path).map(([key, value]) => represent(key, value, actor)),
            )
          : represent(path, records.get(path), actor);
        const etag = collection
          ? tag(req.url, JSON.stringify(body))
          : tag(root, owners.get(root).revision);
        if (
          req.headers['if-match'] &&
          !['*', etag].includes(req.headers['if-match'])
        )
          return fail(412, 'request.preconditionFailed');
        return send(200, body, etag);
      }
      const create = req.method === 'POST';
      const remove = req.method === 'DELETE';
      const kind = (create ? path : parentOf(path)).split('/').at(-1);
      const newRoot = path === '/publishers';
      let input = {};
      if (!remove) {
        try {
          input = await json(req);
        } catch {
          return fail(400, 'request.malformed');
        }
      }
      // Read the latest revision after consuming the body. Commit synchronously.
      const parent = create ? parentOf(path) : path;
      const state = newRoot
        ? { revision: 0, owner: actor.owner }
        : owners.get(root);
      if (!newRoot && (!state || !records.has(parent)))
        return fail(404, 'resource.missing');
      if (state.owner !== actor.owner)
        return fail(ownershipRejection.status, ownershipRejection.code);
      if (!newRoot && req.headers['if-match'] !== tag(root, state.revision))
        return fail(412, 'request.preconditionFailed');
      if (!input || typeof input !== 'object' || Array.isArray(input))
        return fail(422, 'input.invalid');
      const writable =
        create && kind === 'chapters'
          ? [...fields.chapters, 'chapter_code']
          : fields[kind];
      const extra = Object.keys(input).find((key) => !writable.includes(key));
      if (extra)
        return sendProblem(res, 422, 'input.forbiddenField', { field: extra });
      const prior = records.get(path);
      if (kind === 'chapters') {
        const column = records.get(create ? parent : parentOf(parentOf(path)));
        if (column.status !== 'draft')
          return fail(
            409,
            'guard.rejected',
            remove ? 'rule.chapter-deletable' : 'rule.chapter-editable',
          );
      }
      if (remove) {
        records.delete(path);
        return send(204, undefined, tag(root, ++state.revision));
      }
      const candidate = create
        ? { ...input, id: randomUUID() }
        : req.method === 'PUT'
          ? { id: prior.id, chapter_code: prior.chapter_code, ...input }
          : { ...prior, ...input };
      if (
        !string(candidate[newRoot ? 'display_name' : 'title']) ||
        ('planned_chapters' in candidate &&
          !Number.isSafeInteger(candidate.planned_chapters))
      )
        return fail(422, 'input.invalid');
      if (
        kind === 'chapters' &&
        (!string(candidate.chapter_code) ||
          ('summary' in candidate && typeof candidate.summary !== 'string'))
      )
        return fail(422, 'input.invalid');
      if (kind === 'columns') {
        if (
          create
            ? candidate.status !== 'draft'
            : prior.status !== 'draft' ||
              !['draft', 'published'].includes(candidate.status)
        )
          return fail(409, 'guard.rejected', 'rule.column-editable');
        if (
          candidate.status === 'published' &&
          !entries(`${path}/chapters`).length
        )
          return fail(409, 'invariant.violated', 'rule.column-has-chapter');
      }
      const self = create
        ? surface.locationFor(operation, path, candidate.id)
        : path;
      state.revision++;
      owners.set(rootOf(self), state);
      records.set(self, candidate);
      return send(
        create ? 201 : 200,
        represent(self, candidate, actor),
        tag(rootOf(self), state.revision),
        create ? self : undefined,
      );
    } catch (error) {
      if (error.status === 400) return fail(400, error.code);
      console.error(error);
      return fail(500, 'internal.error');
    }
  });
}
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const port = Number(process.env.PORT ?? 8080);
  createReferenceServer().listen(port, '127.0.0.1', () =>
    console.log(`Publishing API listening on http://127.0.0.1:${port}`),
  );
}
