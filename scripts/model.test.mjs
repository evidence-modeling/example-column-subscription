import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const { data } = JSON.parse(readFileSync(
  new URL('../.evidence/acceptance/evidence-acceptance.json', import.meta.url), 'utf8',
));

function writes(id) {
  const flow = data.flows.find(flow => flow.id === id);
  assert.ok(flow, 'Missing flow ' + id);
  return Object.fromEntries(flow.steps
    .filter(step => step.route.method.toUpperCase() === 'POST')
    .map(step => {
      const example = data.examples[step.exampleRef];
      return [example.origin.stepRef, example.value];
    }));
}

test('the publisher grants the paid column and penalizes a missed chapter after the deadline', () => {
  const subscription = writes('journey-subscribe-third-party');
  assert.equal(subscription.grant.column_id, subscription.draft.id);
  assert.equal(subscription.transfer.bill_id, subscription['bill-1'].id);
  assert.equal(subscription['paid-1'].receipt_id, subscription.transfer.id);
  assert.equal(subscription['paid-1'].paid_minor, subscription['bill-1'].amount_due_minor);
  const broken = writes('journey-discontinued-refund');
  assert.equal(broken['request-ch1'].expired_at, '2026-08-14T09:00:00Z');
  assert.ok(Date.parse(broken['breach-penalty'].started_at) > Date.parse(broken['request-ch1'].expired_at));
});
