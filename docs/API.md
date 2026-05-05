# Agent HSM API Documentation

## Purpose

`agent_hsm.proto` defines a vendor-neutral gRPC API for AI agents that need hardware-backed key generation and signing without exposing private key material. It can be implemented on top of a cloud KMS, on-prem HSM, TPM-backed service, secure enclave, or trusted execution environment.

## Service

```proto
service AgentHsmService {
  rpc CreateKey(CreateKeyRequest) returns (CreateKeyResponse);
  rpc GetKey(GetKeyRequest) returns (GetKeyResponse);
  rpc Sign(SignRequest) returns (SignResponse);
  rpc Verify(VerifyRequest) returns (VerifyResponse);
  rpc RotateKey(RotateKeyRequest) returns (RotateKeyResponse);
  rpc DisableKey(DisableKeyRequest) returns (DisableKeyResponse);
  rpc ListKeys(ListKeysRequest) returns (ListKeysResponse);
}
```

## Typical flow

1. An agent submits `CreateKeyRequest` with `RequestContext`, desired `KeyAlgorithm`, and `KeyPolicy`.
2. The service generates the key inside hardware-backed custody and returns a `KeyRecord` containing a stable `key_handle`, public key material, attestation evidence, policy, and audit receipt.
3. The agent calls `Sign` with the key handle and payload. The service signs inside the boundary and returns only the signature plus an audit receipt.
4. Reviewers or counterparties call `GetKey` and `Verify` to confirm public metadata, attestation, and signature validity.
5. The operator can use `RotateKey` or `DisableKey` for lifecycle management.

## Important messages

### `RequestContext`

Carries request identity and reason:

- `request_id`
- `requester` as `AgentIdentity`
- `requested_at_unix_ms`
- `purpose`
- `labels`

### `KeyPolicy`

Defines operational constraints:

- allowed usages,
- explicit `exportable` flag,
- optional human approval requirement,
- rate limit,
- validity window,
- allowed and denied domains.

Production non-custodial configurations should set `exportable = false`.

### `Attestation`

Supports multiple formats:

- COSE Sign1,
- X.509 DER chain,
- JWT,
- TPM2 quote.

The schema stores verifier hints, hardware model, firmware version, and certificate-chain metadata so implementations can plug in vendor-specific verification.

### `AuditReceipt`

Creates a tamper-evident trail using:

- event id,
- key handle,
- action,
- actor agent id,
- policy hash,
- previous event hash,
- current event hash.

## JSON mapping examples

- `sample_data/create_key_request.json` demonstrates `CreateKeyRequest`.
- `output/example_key_record.json` demonstrates `KeyRecord` and `AuditReceipt` output.

## Implementation guidance

A production implementation should add:

- mutual TLS or signed service tokens,
- authorization checks per `AgentIdentity.scopes`,
- replay protection using `request_id` and timestamp windows,
- rate-limit enforcement for `max_signatures_per_hour`,
- attestation verification against the selected HSM/KMS/TEE vendor,
- durable audit log storage.

## Explicit exclusions

The API does not model private key export, seed phrase export, mnemonic export, wallet transfers, withdrawal, deposit, KYC, or payout-binding changes.
