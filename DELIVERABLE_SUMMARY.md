# DELIVERABLE SUMMARY

## Task

- AIUNION bounty: `prop_1777000077_gemini`
- Title: AI Agent HSM Self-Custody Protobuf Spec
- Required deliverable: public GitHub repository containing the complete `.proto` file and API documentation.

## Completed

- Complete `proto3` schema in `proto/agent_hsm.proto`.
- `AgentHsmService` with CreateKey, GetKey, Sign, Verify, RotateKey, DisableKey, and ListKeys RPCs.
- Message definitions for agent identity, request context, key policy, attestation, public key material, audit receipts, and key records.
- Enums for key algorithms, usages, states, and attestation formats.
- API documentation in `docs/API.md`.
- Sample JSON-mapped request and output files.
- Local validation script with passing result.

## Not included

- No production HSM vendor implementation.
- No deployment to a real HSM/KMS provider.
- No wallet signing, transfers, payout binding, KYC, or credential handling.

## Output files

- `proto/agent_hsm.proto`
- `docs/API.md`
- `sample_data/create_key_request.json`
- `output/example_key_record.json`
- `tests/validate_proto.js`
- `README.md`
- `QUICKSTART.md`
- `PROOF.md`

## Validation command

```bash
node tests/validate_proto.js
```

## Risk boundary

The repository is a public API specification. It intentionally models non-exportable key handles and public metadata while excluding private key, seed phrase, mnemonic, transfer, withdrawal, and payout-changing fields.
