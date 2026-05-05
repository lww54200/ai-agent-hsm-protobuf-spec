const fs = require('fs');
const path = require('path');
const protoPath = path.join(__dirname, '..', 'proto', 'agent_hsm.proto');
const text = fs.readFileSync(protoPath, 'utf8');

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

assert(text.includes('syntax = "proto3";'), 'proto3 syntax is required');
assert(/package\s+aiunion\.agenthsm\.v1;/.test(text), 'package name is missing');
assert(/service\s+AgentHsmService\s*{/.test(text), 'AgentHsmService is missing');

const requiredRpcs = ['CreateKey', 'GetKey', 'Sign', 'Verify', 'RotateKey', 'DisableKey', 'ListKeys'];
for (const rpc of requiredRpcs) {
  assert(new RegExp(`rpc\\s+${rpc}\\s*\\(`).test(text), `${rpc} RPC is missing`);
}

const requiredMessages = [
  'AgentIdentity', 'RequestContext', 'KeyPolicy', 'Attestation', 'PublicKeyMaterial',
  'AuditReceipt', 'KeyRecord', 'CreateKeyRequest', 'CreateKeyResponse', 'SignRequest',
  'SignResponse', 'VerifyRequest', 'VerifyResponse'
];
for (const message of requiredMessages) {
  assert(new RegExp(`message\\s+${message}\\s*{`).test(text), `${message} message is missing`);
}

const requiredEnums = ['KeyAlgorithm', 'KeyUsage', 'KeyState', 'AttestationFormat'];
for (const enumName of requiredEnums) {
  assert(new RegExp(`enum\\s+${enumName}\\s*{`).test(text), `${enumName} enum is missing`);
}

assert(text.includes('bool exportable = 2;'), 'KeyPolicy.exportable field is required');
assert(text.includes('bytes public_key_der = 2;'), 'public DER key field is required');
assert(!/private_key|seed_phrase|mnemonic/i.test(text), 'schema must not model private key or seed export');

console.log('agent_hsm.proto validation passed');
