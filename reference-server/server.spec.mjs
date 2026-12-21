import { stubFixture } from '../../../tools/examples/stub-fixture.mjs';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { once } from 'node:events';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { createReferenceServer, profiles, publishing } from './server.mjs';

const root = fileURLToPath(new URL('../../..', import.meta.url));
const server = createReferenceServer();
server.listen(0, '127.0.0.1');
await once(server, 'listening');
try {
  const target = `http://127.0.0.1:${server.address().port}`;
  const { stdout } = await promisify(execFile)(
    process.execPath,
    [
      'apps/cli/dist/cli.js',
      'test',
      '--workspace',
      'examples/column-subscription',
      '--scope',
      publishing,
      '--target',
      target,
      '--no-bail',
      '--concurrency',
      '1',
      '--json',
    ],
    {
      cwd: root,
      maxBuffer: 16 * 1024 * 1024,
      env: {
        ...process.env,
        EVIDENCE_ACCEPTANCE_AUTH_PROFILES: JSON.stringify(profiles),
      },
    },
  ).catch((error) => {
    if (error.stdout) console.error(error.stdout);
    throw error;
  });
  const report = JSON.parse(stdout);
  assert.equal(report.passed, true);
  const steps = report.suites.flatMap((suite) => suite.steps);
  assert.ok(
    steps.every(
      (step) => !step.skipped && step.passed && !step.driftIssues?.length,
    ),
  );
  assert.deepEqual(
    new Set(steps.map((step) => step.status)),
    new Set([200, 201, 204, 304, 401, 403, 404, 405, 409, 412, 422]),
  );
  assert.ok(
    steps.some(
      (step) =>
        step.flow === 'journey-subscribe-third-party' &&
        step.name === 'column-lifecycle#publish',
    ),
  );
  console.log(
    `PASS: column-subscription publishing (${new Set(steps.map((step) => step.flow)).size} flows, ${steps.length} HTTP steps)`,
  );
  const workspace = root + '/examples/column-subscription';
  const { suite, contract, run } = await stubFixture(workspace);
  const { url: chapterUrl } = steps.find(
    (step) =>
      step.flow === 'column-lifecycle' &&
      step.name === 'column-lifecycle#verify-chapter',
  );
  const lifecycle = suite.flows.find(({ id }) => id === 'column-lifecycle');
  const readChapter = lifecycle.steps.find(
    ({ ref }) => ref === 'column-lifecycle#verify-chapter',
  );
  const headers = {
    authorization: `Bearer ${profiles.primary[readChapter.actingRoleRef].token}`,
  };
  const chapter = await fetch(chapterUrl, { headers });
  assert.equal(chapter.status, 200);
  const etag = chapter.headers.get('etag');
  const values = await chapter.json();
  assert.equal(values.chapter_code, 'SD-01');
  assert.equal(Object.hasOwn(values, 'summary'), false);
  const rejected = await fetch(chapterUrl, {
    method: 'DELETE',
    headers: { ...headers, 'if-match': etag },
  });
  assert.equal(rejected.status, 409);
  const { code, failedRuleRef } = await rejected.json();
  assert.equal(code, 'guard.rejected');
  assert.equal(failedRuleRef, 'rule.chapter-deletable');
  const unchanged = await fetch(chapterUrl, {
    headers: { ...headers, 'if-none-match': etag },
  });
  assert.equal(unchanged.status, 304);

  const deleteChapter = lifecycle.steps.find(
    ({ ref }) => ref === 'column-lifecycle#delete-chapter',
  );
  const publishedDelete = {
    ...lifecycle,
    id: 'published-chapter-delete',
    steps: [
      ...lifecycle.steps,
      {
        ...deleteChapter,
        ref: 'published-chapter-delete#reject',
        navigation: { kind: 'entry', path: deleteChapter.route.path },
        parameters: readChapter.parameters,
        dependencies: [readChapter.ref],
        ifMatchFrom: readChapter.ref,
        status: 409,
        assertions: {
          '$.code': 'guard.rejected',
          '$.failedRuleRef': 'rule.chapter-deletable',
        },
      },
    ],
  };
  const publishedDeleteResult = await run(
    { ...suite, flows: [publishedDelete] },
    {
      targetUrl: 'http://stub.evidence.invalid',
      scope: '@stub',
      stubMap: new Map(),
      stubContract: contract([publishing]),
      strictDrift: true,
      timeoutMs: suite.execution.acceptance.timeoutMs,
      concurrency: 1,
    },
  );
  assert.deepEqual(
    publishedDeleteResult.filter(
      (step) => step.skipped || !step.passed || step.driftIssues?.length,
    ),
    [],
  );

  // Run the full journey with the contract and payment contexts stubbed.
  const flow = suite.flows.find(
    (flow) => flow.id === 'journey-subscribe-third-party',
  );
  const external = [
    ...new Set(flow.steps.map((step) => step.contextRef)),
  ].filter((id) => id !== publishing);
  const stubContract = contract(external);
  const journeys = [flow, { ...flow, id: `${flow.id}-repeat` }];
  const journey = await run(
    { ...suite, flows: journeys },
    {
      targetUrl: target,
      scope: publishing,
      stubMap: new Map(),
      authProfiles: profiles,
      stubContract,
      strictDrift: true,
      timeoutMs: 5000,
      concurrency: 1,
    },
  );
  assert.deepEqual(
    journey.filter(
      (step) => step.skipped || !step.passed || step.driftIssues?.length,
    ),
    [],
  );
  const columnIds = journeys.map(({ id: journeyId }) => {
    const value = (step, key) =>
      journey
        .find((item) => item.flow === journeyId && item.name === step)
        .assertions.find(
          (assertion) => assertion.path === `jsonpath.$["${key}"]`,
        ).actual;
    const id = value('column-lifecycle#draft', 'id');
    assert.notEqual(id, 'column-system-design');
    assert.equal(value('subscribe-core#subscribe-1', 'column_id'), id);
    assert.equal(value('subscribe-core#grant', 'column_id'), id);
    return id;
  });
  assert.equal(new Set(columnIds).size, journeys.length);
  const seed = suite.flows
    .find(({ id }) => id === 'author-proposal-channel')
    .domainSeeds.find(({ values }) => values.chapter_code === 'SD-01');
  assert.ok(seed);
  assert.equal(
    (await fetch(`${target}/__reset`, { method: 'POST' })).status,
    200,
  );
  const restored = await fetch(new URL(seed.path, target), { headers });
  assert.equal(restored.status, 200);
  const { _links: restoredLinks, ...seedValues } = await restored.json();
  assert.deepEqual(seedValues, seed.values);
  assert.equal(restoredLinks.self.href, seed.path);
  assert.equal((await fetch(chapterUrl, { headers })).status, 404);
  console.log(`PASS: publishing → subscription (${journey.length} HTTP steps)`);
} finally {
  await new Promise((resolve) => server.close(resolve));
}
