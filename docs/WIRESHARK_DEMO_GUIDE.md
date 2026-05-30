# Wireshark Demo Guide — Step by Step

## Before you present

- [ ] Node.js installed, `npm install` completed
- [ ] Wireshark + Npcap installed (loopback support enabled during Npcap install)
- [ ] Certificate generated (`npm run generate-cert`) for HTTPS part
- [ ] Close extra browsers/tabs to reduce noise in capture
- [ ] Use demo credentials: **demo.student** / **SuperSecret123!**

---

## 1. Choose capture interface

| Scenario | Interface in Wireshark |
|----------|------------------------|
| Traffic to `localhost` on same PC | **Npcap Loopback Adapter** |
| Traffic to your PC's LAN IP from another device | **Wi-Fi** or **Ethernet** |

1. Open Wireshark.
2. Select the interface → double-click to start capture (blue fin icon).
3. Optional: Capture → Options → check **Use multiple interfaces** only if you know you need it.

---

## 2. HTTP demonstration (credentials exposed)

### Start server

```powershell
npm run start:http
```

### Generate traffic

1. Browser: `http://localhost:3000`
2. Enter username and password → **Sign In**
3. Do **not** use the server console for proof — credentials appear only in Wireshark.

### Stop capture

Click the red **Stop** square in Wireshark.

### Display filters (HTTP)

Use one at a time in the filter bar:

| Filter | When to use |
|--------|-------------|
| `http` | Show only HTTP packets |
| `tcp.port == 3000` | All traffic to/from demo server |
| `http.request.method == "POST"` | Login POST only |
| `http contains "password"` | Quick find credential string |

### Find plaintext credentials

**Method A — Follow TCP Stream (best for slides)**

1. Apply filter: `http` or `tcp.port == 3000`
2. Click a **POST /login** packet (or any HTTP packet from the session).
3. Right-click → **Follow** → **TCP Stream**
4. You should see:

```http
POST /login HTTP/1.1
...
username=demo.student&password=SuperSecret123!
```

**Method B — Packet details pane**

1. Select POST packet → expand **Hypertext Transfer Protocol**
2. Look for **HTML Form URL Encoded** or line-based form data
3. Expand **Form item** fields: `username`, `password`

### Screenshot suggestions (HTTP)

| # | What to capture |
|---|-----------------|
| 1 | Wireshark main list with `http` filter and POST visible |
| 2 | **Follow TCP Stream** window showing full username & password |
| 3 | Packet Details → HTTP expanded with form fields |
| 4 | Browser login page with red **HTTP — Plaintext** badge |
| 5 | Packet Bytes pane with `password` search hit (optional) |

---

## 3. HTTPS demonstration (credentials hidden)

### Prepare fresh capture

File → **New** (or clear with a new capture file) so HTTP packets do not confuse the audience.

### Start server

```powershell
npm run start:https
```

### Browser

1. Go to `https://localhost:3443`
2. Accept certificate warning (**Advanced** → proceed — lab only).
3. Submit the same demo login.

### Display filters (HTTPS)

| Filter | Purpose |
|--------|---------|
| `tcp.port == 3443` | All traffic to HTTPS server |
| `tls` | TLS handshake + encrypted records |
| `tls.handshake.type == 1` | Client Hello (optional slide) |
| `ssl || tls` | Broader TLS visibility |

### What you will NOT see

- No readable `username=` or `password=` in packet bytes
- Application data shows as **TLS Application Data** or **Encrypted Application Data**

### What you CAN show

1. **TLS Handshake** — Server Hello, certificate exchange (still not the password).
2. **Encrypted records** — hex/encrypted payload only.
3. Compare to HTTP stream from earlier slide.

### Optional: TLS keys (advanced — skip for beginners)

Decrypting your own session requires exporting NSS Key Log from browser — **not required** for this demo. The teaching point is: attacker without keys sees ciphertext only.

### Screenshot suggestions (HTTPS)

| # | What to capture |
|---|-----------------|
| 1 | Filter `tcp.port == 3443` — TLS packets listed |
| 2 | Packet details: **Application Data** with no readable password |
| 3 | Same login form with green **HTTPS — Encrypted** badge |
| 4 | Side-by-side with HTTP TCP stream (two-slide comparison) |

---

## 4. Live presentation script (5 min capture section)

1. *"I'm starting capture on loopback while our vulnerable bank app runs on HTTP."*
2. Submit login → stop capture.
3. *"Wireshark is not magic — on HTTP, the protocol itself carries form data in cleartext."*
4. Show TCP Stream.
5. *"Now the same app over HTTPS — same password, different outcome."*
6. Show only encrypted blobs.
7. *"HTTPS does not replace authentication or server security — it protects data in transit."*

---

## 5. Fake attacker view (bonus)

Open in browser after HTTP demo:

`http://localhost:3000/attacker-view.html`

Use it as a narrative bridge before showing real Wireshark captures.

---

## 6. Save captures for grading

File → Save As → `http-login-demo.pcapng` and `https-login-demo.pcapng`

Attach to report with screenshots annotated in PowerPoint.
