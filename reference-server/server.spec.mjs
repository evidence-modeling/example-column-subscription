import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { close, httpSurface, listen, readContract } from './http.mjs';
import { createJourneyServer } from './journey.mjs';
import { createReferenceServer, profiles, publishing } from './server.mjs';

const workspace = fileURLToPath(new URL('../', import.meta.url));
const cli = fileURLToPath(new URL('../scripts/evidence', import.meta.url));
const plan = readContract('acceptance/evidence-acceptance.json');
assert.equal(plan.kind, 'AcceptancePlan');
const { flows } = plan.data;
const authorization = (role, slot = 'primary') => ({
  authorization: `Bearer ${profiles[slot][role].token}`,
});
const failed = (step) =>
  step.skipped || !step.passed || step.driftIssues?.length;

async function runAcceptance(target, ...args) {
  const { stdout } = await promisify(execFile)(
    cli,
    [
      'test',
      '--workspace',
      workspace,
      '--target',
      target,
      '--no-bail',
      '--concurrency',
      '1',
      '--json',
      ...args,
    ],
    {
      cwd: workspace,
      maxBuffer: 16 * 1024 * 1024,
      env: {
        ...process.env,
        EVIDENCE_ACCEPTANCE_AUTH_PROFILES: JSON.stringify(profiles),
      },
    },
  ).catch((error) => {
    if (error.stdout) {
      const report = JSON.parse(error.stdout);
      const failures = report.suites?.flatMap(({ steps }) =>
        steps
          .filter((step) => !step.skipped && failed(step))
          .map(
            ({
              name,
              url,
              status,
              expectedStatus,
              driftIssues,
              assertions,
            }) => ({
              name,
              url,
              status,
              expectedStatus,
              driftIssues,
              assertions: assertions.filter(({ passed }) => !passed),
            }),
          ),
      );
      throw new Error(
        JSON.stringify({ error: report.error, failures }, null, 2),
      );
    }
    throw error;
  });
  const report = JSON.parse(stdout);
  assert.equal(report.passed, true);
  const steps = report.suites.flatMap((suite) => suite.steps);
  assert.ok(steps.length > 0);
  assert.deepEqual(steps.filter(failed), []);
  return steps;
}

async function runJourney(target, id) {
  const flow = flows.find((flow) => flow.id === id);
  assert.ok(flow);
  // A scoped run replaces the required domain writes with seed reads. Route the
  // whole journey through loopback so each downstream request uses real IDs.
  const steps = await runAcceptance(
    target,
    '--filter',
    id,
    '--tier',
    flow.tier,
  );
  assert.equal(steps.length, flow.steps.length);
  const byOccurrence = new Map(
    flow.steps.map(({ occurrenceId, route, provenance, status }, index) => {
      const step = steps[index];
      const reportId =
        provenance.sourceKind === 'delegated'
          ? `${provenance.prerequisiteAlias}${provenance.storyId}`
          : occurrenceId;
      assert.equal(step.flow, id);
      assert.equal(step.occurrenceId, reportId);
      assert.equal(step.method, route.method);
      assert.equal(step.status, status);
      const path = new URL(step.url).pathname.split('/');
      assert.deepEqual(
        route.path
          .split('/')
          .map((part, index) =>
            part.startsWith('{') && path[index] ? path[index] : part,
          ),
        path,
      );
      return [occurrenceId, step];
    }),
  );
  return (occurrenceId) => {
    const step = byOccurrence.get(occurrenceId);
    assert.ok(step, occurrenceId);
    return step;
  };
}

function value(step, field) {
  const path = `jsonpath.$[${JSON.stringify(field)}]`;
  const assertion = step.assertions.find(
    (assertion) => assertion.path === path,
  );
  assert.ok(assertion, `${step.name} checks ${field}`);
  return assertion.actual;
}

test('publishing service passes its scoped acceptance plan', async () => {
  const server = createReferenceServer();
  const target = await listen(server);
  try {
    const steps = await runAcceptance(target, '--scope', publishing);
    assert.deepEqual(
      new Set(steps.map(({ status }) => status)),
      new Set([200, 201, 204, 304, 401, 403, 404, 405, 409, 412, 422]),
    );
    assert.ok(
      steps.some(
        ({ flow, name }) =>
          flow === 'journey-subscribe-third-party' &&
          name === 'column-lifecycle#publish',
      ),
    );
    const chapterRead = flows
      .find(({ id }) => id === 'column-lifecycle')
      .steps.find(
        ({ occurrenceId }) =>
          occurrenceId === 'column-lifecycle#verify-chapter',
      );
    const headers = authorization(chapterRead.actingRoleRef);
    const { url: chapterUrl } = steps.find(
      ({ flow, name }) =>
        flow === 'column-lifecycle' && name === chapterRead.occurrenceId,
    );
    const chapter = await fetch(chapterUrl, { headers });
    assert.equal(chapter.status, 200);
    const etag = chapter.headers.get('etag');
    const values = await chapter.json();
    assert.equal(values.chapter_code, 'SD-01');
    assert.equal(Object.hasOwn(values, 'summary'), false);

    for (const [slot, status, code] of [
      ['primary', 409, 'guard.rejected'],
      [
        'foreign',
        readContract('config.json').acceptance?.ownership?.rejectionStatus ??
          404,
      ],
    ]) {
      const response = await fetch(chapterUrl, {
        method: 'DELETE',
        headers: {
          ...authorization(chapterRead.actingRoleRef, slot),
          'if-match': etag,
        },
      });
      assert.equal(response.status, status);
      const problem = await response.json();
      assert.equal(
        problem.code,
        code ?? (status === 403 ? 'role.forbidden' : 'resource.missing'),
      );
      if (slot === 'primary')
        assert.equal(problem.failedRuleRef, 'rule.chapter-deletable');
    }
    const unchanged = await fetch(chapterUrl, {
      headers: { ...headers, 'if-none-match': etag },
    });
    assert.equal(unchanged.status, 304);
    assert.equal(await unchanged.text(), '');

    const seed = httpSurface(publishing).seeds.find(
      ({ values }) => values.chapter_code === 'SD-01',
    );
    assert.ok(seed);
    assert.equal(
      (await fetch(`${target}/__reset`, { method: 'POST' })).status,
      200,
    );
    const restored = await fetch(new URL(seed.path, target), { headers });
    assert.equal(restored.status, 200);
    const { _links, ...seedValues } = await restored.json();
    assert.deepEqual(seedValues, seed.values);
    assert.equal(_links.self.href, seed.path);
    assert.equal((await fetch(chapterUrl, { headers })).status, 404);
    console.log(
      `PASS: column-subscription publishing (${new Set(steps.map(({ flow }) => flow)).size} flows, ${steps.length} HTTP steps)`,
    );
  } finally {
    await close(server);
  }
});

test('third-party payment and subscription use fresh publishing IDs', async () => {
  const journey = createJourneyServer();
  const journeyTarget = await listen(journey);
  try {
    const columns = new Set();
    const subscriptions = new Set();
    const receipts = new Set();
    for (let round = 0; round < 2; round++) {
      const step = await runJourney(
        journeyTarget,
        'journey-subscribe-third-party',
      );
      const column = value(step('column-lifecycle#draft'), 'id');
      assert.notEqual(column, 'column-system-design');
      assert.equal(value(step('subscribe-core#register-column'), 'id'), column);
      assert.equal(
        value(step('subscribe-core#subscribe-1'), 'column_id'),
        column,
      );
      assert.equal(value(step('subscribe-core#grant'), 'column_id'), column);
      const bill = value(step('subscribe-core#bill-1'), 'id');
      const transfer = step(
        'subscribe-core/@payment-proof-slot/third-party-pay#transfer',
      );
      assert.equal(value(transfer, 'bill_id'), bill);
      const receipt = value(transfer, 'id');
      assert.equal(value(step('subscribe-core#paid-1'), 'receipt_id'), receipt);
      columns.add(column);
      subscriptions.add(value(step('subscribe-core#subscribe-1'), 'id'));
      receipts.add(receipt);
    }
    assert.equal(columns.size, 2);
    assert.equal(subscriptions.size, 2);
    assert.equal(receipts.size, 2);
    console.log(
      'PASS: publishing → third-party payment → subscription (2 rounds)',
    );
  } finally {
    await close(journey);
  }
});
