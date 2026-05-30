/**
 * Cybersecurity demo server: HTTP vs HTTPS login
 * FOR LOCAL LAB USE ONLY — credentials are demonstrated via Wireshark only, not server logs.
 */

const fs = require('fs');
const path = require('path');
const http = require('http');
const https = require('https');
const express = require('express');

const args = process.argv.slice(2);
const modeArg = args.find((a) => a.startsWith('--mode='));
const mode = modeArg ? modeArg.split('=')[1] : 'http';

const HTTP_PORT = 3043;
const HTTPS_PORT = 3443;
const CERT_DIR = path.join(__dirname, 'certs');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/login', (req, res) => {
  // Server accepts login but does NOT print credentials.
  // In this lab, the "attacker" discovers them only with Wireshark (network sniffing).
  const protocol = req.secure ? 'HTTPS' : 'HTTP';
  console.log(`[${protocol}] POST /login — inspect capture in Wireshark (not this console).`);

  res.sendFile(path.join(__dirname, 'public', 'success.html'));
});

function loadHttpsOptions() {
  const keyPath = path.join(CERT_DIR, 'server.key');
  const certPath = path.join(CERT_DIR, 'server.crt');

  if (!fs.existsSync(keyPath) || !fs.existsSync(certPath)) {
    console.error('\n[ERROR] SSL certificate not found.');
    console.error('Run: npm run generate-cert');
    console.error('Then: npm run start:https\n');
    process.exit(1);
  }

  return {
    key: fs.readFileSync(keyPath),
    cert: fs.readFileSync(certPath),
  };
}

if (mode === 'https') {
  const options = loadHttpsOptions();
  https.createServer(options, app).listen(HTTPS_PORT, () => {
    console.log('\n--- HTTPS Demo Server (encrypted) ---');
    console.log(`Open: https://localhost:${HTTPS_PORT}`);
    console.log('Browser warning: accept self-signed cert for lab only.');
    console.log('Wireshark filter: tls || tcp.port == 3443\n');
  });
} else {
  http.createServer(app).listen(HTTP_PORT, () => {
    console.log('\n--- HTTP Demo Server (plaintext) ---');
    console.log(`Open: http://localhost:${HTTP_PORT}`);
    console.log('Wireshark filter: http || tcp.port == 3043\n');
  });
}
