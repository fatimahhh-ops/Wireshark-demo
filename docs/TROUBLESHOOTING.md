# Troubleshooting

## Wireshark shows no packets for localhost

**Cause:** Capturing wrong interface.

**Fix:**
1. Use **Npcap Loopback Adapter** (install Npcap with Wireshark; enable loopback during setup).
2. Reinstall Npcap if missing: Wireshark installer → change → Npcap → support loopback.
3. Alternative: access server via your LAN IP (`http://192.168.x.x:3000`) and capture **Wi-Fi/Ethernet**.

---

## `npm install` fails

**Fix:**
- Install Node.js LTS from https://nodejs.org
- Run PowerShell as normal user in project folder
- If corporate proxy: `npm config get proxy` or use offline `node_modules` copy

---

## `npm run generate-cert` fails

**Default:** Certificates are created with Node.js (`scripts/generate-cert.js`) — OpenSSL is **not** required.

**If you use OpenSSL scripts instead:**
1. `winget install ShiningLight.OpenSSL` then reopen terminal
2. Git Bash: `bash scripts/generate-cert.sh`
3. Or run `npm run generate-cert:openssl` after OpenSSL is on PATH

---

## HTTPS server exits: certificate not found

**Fix:**
```powershell
npm run generate-cert
dir certs
```
You should see `server.key` and `server.crt`.

---

## Browser blocks HTTPS / certificate error

**Expected** for self-signed lab cert.

**Fix:** Click Advanced → Proceed to localhost (wording varies by browser).  
Explain in presentation: production uses certificates from trusted CAs.

---

## Port 3000 or 3443 already in use

**Fix:**
```powershell
netstat -ano | findstr :3000
taskkill /PID <pid> /F
```
Or edit ports in `server.js` (`HTTP_PORT` / `HTTPS_PORT`) and update Wireshark filters.

---

## HTTP filter shows nothing but web page works

**Fix:**
- Confirm URL is `http://` not `https://`
- Try `tcp.port == 3000` instead of `http`
- Disable VPN/filter drivers temporarily
- Capture *before* loading page; submit login while capture runs

---

## Too many packets / noise

**Fix:**
- Close other tabs and background apps
- Use display filters: `http`, `tcp.port == 3000`
- Capture only during login submit (short window)

---

## POST not visible — only GET requests

**Fix:**
- Ensure you clicked **Sign In** (form POST), not just loaded the page
- Filter: `http.request.method == "POST"`

---

## Server console does not print username/password

**Expected.** Credentials are demonstrated **only in Wireshark** (by design).

**Fix if Wireshark has no password:**
- Capture on **Npcap Loopback** before login
- Use **Follow → TCP Stream** on HTTP POST
- Filter `http` or `tcp.port == 3000`

---

## Ethics reminder

If capture fails on a network, do **not** switch to public Wi‑Fi without permission. Fix loopback or use your own lab network only.
