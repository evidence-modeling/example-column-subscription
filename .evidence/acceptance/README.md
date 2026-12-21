# Bruno acceptance

Plan digest `sha256:03dc9b3f8c04b5d90943c0d6667f48d973b88eb02856d46088abaf99ca201a70`. The collection runs with official Bruno CLI 4.3.0 in its safe sandbox.

Pass `--env-var "host=$BRUNO_TEST_HOST"` to target a different test service origin. Set `BRUNO_TEST_HOST` to that origin, for example `http://127.0.0.1:8080`. Evidence manages `environments/test.bru` and its business clocks.

## Local test credentials

Match each credential to its role reference and identity slot below. Append one `--env-var "<Bruno variable>=$LOCAL_TEST_CREDENTIAL"` per variable used by the flow. Use a separate local credential for the `foreign` slot.

| Bruno variable | Role reference | Identity slot |
| --- | --- | --- |
| `auth_foreign_a910724ede267eb3` | 1bf0e138-6298-5481-a350-8c56514e66da | `foreign` |
| `auth_primary_08dc8ffd48308e76` | 02bc0b92-4ba9-5fb9-91ed-0e11a40f9688 | `primary` |
| `auth_primary_08fd50b1e03f8227` | 60b7d85d-04da-500d-81c7-b9f0056cb5aa | `primary` |
| `auth_primary_1a37999d21ce5dd0` | cdd95679-8fc6-56d8-a987-5fd35581e69c | `primary` |
| `auth_primary_600f9e610394dcf6` | 460a00e3-220a-54de-92eb-b71ef5a84d48 | `primary` |
| `auth_primary_7563e19e8d40b4e0` | 0a3d30d1-8b0d-5947-827e-087e487c0003 | `primary` |
| `auth_primary_8dd9c062e25c9e39` | role.unauthorized | `primary` |
| `auth_primary_a910724ede267eb3` | 1bf0e138-6298-5481-a350-8c56514e66da | `primary` |
| `auth_primary_adbdea26d2dd3acf` | ad265ca1-91b0-5b37-8a39-5c6107f27dd3 | `primary` |
| `auth_primary_b649883bfb0411ff` | db6fc3af-2923-59dd-8d9a-4f2f62b0586e | `primary` |
| `auth_primary_b716ac691764c682` | 11f5265c-d1c6-566f-a963-c40e60f64626 | `primary` |
| `auth_primary_beccd78ac24418c9` | b1c1650b-95cb-5b0b-9baf-cec6c8bb1215 | `primary` |
| `auth_primary_d89cb0f1af7bcd52` | 7fb6eb55-4d79-5fb2-8684-41bc85742904 | `primary` |
| `auth_primary_dcf9346ad3b9b803` | 91489615-bde4-5900-a033-1d89eca8a587 | `primary` |
| `auth_primary_f53bcce398ccabb0` | b6dce689-1812-5587-91fb-5e8f6539b7e1 | `primary` |
| `auth_primary_f5efa53f8fbabee2` | 2ab3eaa8-9965-5541-b1a1-bab842905ab8 | `primary` |

From the collection directory, run one flow with `bru run <tier>/<flow> --env test --sandbox safe --bail --env-var "host=$BRUNO_TEST_HOST"`. Each flow folder has the scenario name in its metadata.

Reset the test ledger and reload seeds before each independent flow, including derived flows and retries. When isolation is manual, run one folder at a time.

## Commands from the project root

Use tier commands when the test environment provides per-flow isolation.

- smoke (4 flows, 45 mapped requests)

  ```sh
  (cd .evidence/acceptance && npx @usebruno/cli run 00-smoke -r --env test --bail)
  ```

- happy (21 flows, 663 mapped requests)

  ```sh
  (cd .evidence/acceptance && npx @usebruno/cli run 10-happy-path -r --env test)
  ```

- ruleCounterexamples (2 flows, 19 mapped requests)

  ```sh
  (cd .evidence/acceptance && npx @usebruno/cli run 20-rule-counterexamples -r --env test)
  ```

- full (296 flows, 5626 mapped requests)

  ```sh
  (cd .evidence/acceptance && npx @usebruno/cli run 00-smoke 10-happy-path 20-rule-counterexamples 30-derived-neg -r --env test)
  ```

## Assertion coverage and failure lookup

`bruno-tool-binding.json` maps each flow and occurrence to its ordered requests, negative-case source, and obligation IDs. The full ID is the percent-encoded flow ID, a slash, the percent-encoded occurrence ID, a slash, and the obligation suffix. `requestCount` is the end of the occurrence’s request prefix. `unsupported` lists obligations requiring formal acceptance.

0 flows require the native runner.
- Use formal acceptance for idempotency, true concurrency, async polling, and full response-schema obligations. Prefixes stop after a failing request.
- Location and generated identity checks in Bruno cover conventional ASCII HTTP(S) hostnames and dotted-decimal IPv4. Full URL semantics, including IPv6, internationalized or escaped hostnames, and noncanonical address syntax, require formal acceptance.
- Request counts cover plan-mapped requests. The collection can also contain auxiliary summary checks.

For client verification, read interaction-acceptance.json and copy client-binding.example.json outside the managed directory into the client project. Set kind to ClientBinding, supply build identity and locators, and check stable IDs after each export. Keep credentials separate.
Use the failed request name and its assertion to locate the occurrence. From the project root, open `.evidence/delivery/implementation/manifest.json` to find a capability's slice key. Look up that key under `bySlice` in `bruno-tool-binding.json` for runnable prefixes and negative cases. `.evidence/delivery/implementation/triage.json` lists common failure causes.
