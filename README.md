# AI Agent HSM Self-Custody Protobuf Spec

Public deliverable for AIUNION bounty `prop_1777000077_gemini`: a complete Protobuf API schema that lets AI agents request hardware-backed key generation while keeping private key material non-exportable.

## What this repository contains

- `proto/agent_hsm.proto` — versioned `proto3` API schema for an HSM/KMS/TEE-backed key service.
- `docs/API.md` — endpoint, message, security, and integration notes.
- `sample_data/create_key_request.json` — example request using JSON mapping for `CreateKeyRequest`.
- `output/example_key_record.json` — example public key record and audit receipt returned by an implementation.
- `tests/validate_proto.js` — local validation script that checks required services, RPCs, messages, enums, and non-exportability boundaries.

## Quick run

```bash
node tests/validate_proto.js
```

Expected output:

```text
agent_hsm.proto validation passed
```

## API scope

The schema defines `AgentHsmService` with these RPCs:

1. `CreateKey` — create a new hardware-backed key for an agent.
2. `GetKey` — fetch public metadata and attestation for a key handle.
3. `Sign` — request non-exportable signing from a key handle.
4. `Verify` — verify signatures against stored public key metadata.
5. `RotateKey` — create a successor key linked to a predecessor.
6. `DisableKey` — disable future use while preserving audit receipts.
7. `ListKeys` — list key handles in the caller's scope.

## Security model

- Private keys are generated and retained inside an HSM/KMS/TEE provider.
- The API exposes key handles, public keys, attestations, policy metadata, signatures, and audit receipts.
- `KeyPolicy.exportable` exists so clients and reviewers can explicitly verify that production keys are configured as non-exportable.
- The schema does not include fields for private keys, seed phrases, mnemonics, wallet transfers, payout binding, or withdrawal flows.

## Environment requirements

- Node.js 18+ for the repository validation script.
- No external npm packages are required.
- A Protobuf compiler is optional for downstream implementers; this deliverable is the API specification.

## Example

See `sample_data/create_key_request.json` for a request that creates an Ed25519 audit-log key with:

- non-exportable hardware backing,
- attestation required,
- bounded signing rate,
- explicit allowed/denied domains,
- agent/operator identity metadata.

See `output/example_key_record.json` for the corresponding public key record shape.

## Limitations and future enhancements

- This repository is an API specification, not an HSM vendor implementation.
- Vendor-specific attestation verification is represented through flexible `Attestation` fields.
- Production deployments should add transport authentication, authorization middleware, replay protection, and vendor-specific conformance tests.

## Safety boundary

This deliverable is local, public, and specification-only. It performs no wallet signing, no transfers, no KYC, no payout changes, and no credential access.
