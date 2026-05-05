# PROOF

## Validation command

```bash
node tests/validate_proto.js
```

## Validation result

```text
agent_hsm.proto validation passed
```

## Reviewer quick check

1. Open `proto/agent_hsm.proto` and confirm it defines `AgentHsmService`.
2. Confirm the service includes CreateKey, GetKey, Sign, Verify, RotateKey, DisableKey, and ListKeys.
3. Review `docs/API.md` for integration and security notes.
4. Review `sample_data/create_key_request.json` and `output/example_key_record.json` for example request/response mappings.
5. Run `node tests/validate_proto.js`.

## Sensitive-data scan scope

Public files only. The repository contains no private keys, seed phrases, mnemonics, cookies, tokens, API keys, payout bindings, or wallet credentials.
