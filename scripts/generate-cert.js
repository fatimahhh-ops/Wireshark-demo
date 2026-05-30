/**
 * Generate self-signed certificate using Node.js (no OpenSSL required).
 * FOR LOCAL LAB USE ONLY.
 */

const fs = require('fs');
const path = require('path');
const selfsigned = require('selfsigned');

const certDir = path.join(__dirname, '..', 'certs');
const attrs = [{ name: 'commonName', value: 'localhost' }];
const options = {
  days: 365,
  keySize: 2048,
  algorithm: 'sha256',
  extensions: [
    { name: 'basicConstraints', cA: true },
    {
      name: 'keyUsage',
      keyCertSign: true,
      digitalSignature: true,
      nonRepudiation: true,
      keyEncipherment: true,
      dataEncipherment: true,
    },
    {
      name: 'subjectAltName',
      altNames: [
        { type: 2, value: 'localhost' },
        { type: 7, ip: '127.0.0.1' },
      ],
    },
  ],
};

fs.mkdirSync(certDir, { recursive: true });

const pems = selfsigned.generate(attrs, options);

fs.writeFileSync(path.join(certDir, 'server.key'), pems.private);
fs.writeFileSync(path.join(certDir, 'server.crt'), pems.cert);

console.log('\nCertificate created (Node.js):');
console.log('  ' + path.join(certDir, 'server.key'));
console.log('  ' + path.join(certDir, 'server.crt'));
console.log('\nStart HTTPS: npm run start:https\n');
