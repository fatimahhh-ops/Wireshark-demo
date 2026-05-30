# Presentation Guide — From Scratch (Wireshark Demo)

Use this document as your **master script** for the university presentation. Follow each phase in order.

---

## Core rule: prove credentials with Wireshark only

| Role | What they can see |
|------|-------------------|
| **Attacker (you in the demo)** | Network packets in **Wireshark** — passive sniffing |
| **Server (Node.js console)** | Must **NOT** be used to show stolen passwords |

A real attacker on the network **does not** have access to the web server’s terminal. They only see traffic on the wire. Your presentation must therefore:

1. Start Wireshark **before** login.
2. Submit the login form in the browser.
3. Stop capture and use **Follow → TCP Stream** (HTTP) to read credentials from packets.
4. **Do not** open or point at the PowerShell window to reveal the password.

The server only prints: `POST /login — inspect capture in Wireshark`. That reminds you where the proof lives.

---

**Demo credentials (use only these):**
- Username: `demo.student`
- Password: `SuperSecret123!`

**Project folder:**
```powershell
cd C:\Users\saadq\Projects\http-https-wireshark-demo
```

---

## Phase 0 — Before presentation day (one-time setup)

### Step 0.1 — Install required software

| # | Software | Download | Verify |
|---|----------|----------|--------|
| 1 | Node.js 18+ | https://nodejs.org | `node -v` |
| 2 | Wireshark | https://www.wireshark.org | Open Wireshark |
| 3 | Npcap (with Wireshark) | Included in Wireshark installer | During install: enable **Support loopback traffic** |

### Step 0.2 — Install project dependencies

1. Open **PowerShell**.
2. Run:
   ```powershell
   cd C:\Users\saadq\Projects\http-https-wireshark-demo
   npm install
   ```
3. Wait until you see `added XX packages` with no errors.

### Step 0.3 — Generate HTTPS certificate (one time)

```powershell
npm run generate-cert
```

**Expected output:** paths to `certs\server.key` and `certs\server.crt`.

### Step 0.4 — Practice run (recommended)

1. Run HTTP server → login once → confirm Wireshark shows password.
2. Run HTTPS server → login once → confirm Wireshark shows encrypted data only.
3. Save two practice screenshots for your slides.

### Step 0.5 — Prepare slides & screenshots

See [Screenshot checklist](#screenshot-checklist-for-slides) at the end of this file.

---

## Phase 1 — 30 minutes before you present (room setup)

### Step 1.1 — Close unnecessary apps

Close extra browsers, downloads, and streaming apps. They create packet noise in Wireshark.

### Step 1.2 — Open windows you will need

Arrange on screen (or use two monitors):

| Window | Purpose |
|--------|---------|
| PowerPoint / slides | Your talk |
| Wireshark | **Primary demo window** — where credentials are found |
| Browser | Login page only |
| PowerShell | Start/stop server only — **hide or minimize** during capture |
| This file or printed notes | Script |

### Step 1.3 — Test loopback capture

1. Open **Wireshark**.
2. On the home screen, find **Npcap Loopback Adapter**.
3. Double-click it → capture starts (toolbar shows packets counting).
4. In browser, open any site briefly → confirm packets appear.
5. Click the **red Stop** button.
6. **File → New** to clear for the real demo.

> **If you do not see Npcap Loopback Adapter:** reinstall Npcap with loopback support, or capture on **Wi-Fi/Ethernet** and use your PC’s LAN IP instead of `localhost` (see [TROUBLESHOOTING.md](TROUBLESHOOTING.md)).

### Step 1.4 — Pre-type Wireshark filters (optional)

Open Notepad with these lines to copy-paste during demo:

```
http
tcp.port == 3000
http.request.method == "POST"
http contains "password"

tls
tcp.port == 3443
```

---

## Phase 2 — Presentation opening (slides 1–5, ~5 minutes)

### Step 2.1 — Introduce the project (Slide 1)

**Say:**
> "Today I will demonstrate Password Exposure Over HTTP versus HTTPS using network sniffing with Wireshark. Everything runs locally on my machine — this is an authorized lab demo only."

### Step 2.2 — Agenda (Slide 2)

**Say:**
> "First I explain the threat, then I capture real login traffic over HTTP and show the password in plaintext. Then I repeat the same login over HTTPS and show that Wireshark cannot read the password."

### Step 2.3 — Threat model (Slide 3)

**Say:**
> "A passive attacker on the same network — for example public Wi‑Fi — can capture packets without hacking the server. Wireshark is a legitimate tool used by security professionals; in the wrong hands on an unencrypted connection, it exposes credentials."

### Step 2.4 — How HTTP works (Slide 4)

**Say:**
> "When you submit a login form over HTTP, the browser sends a POST request. The username and password travel in the request body as plain text. HTTP does not encrypt application data."

### Step 2.5 — Lab architecture (Slide 5)

**Say:**
> "Our lab has a simple Node.js login page. Wireshark captures traffic between the browser and server. We will run the same application twice — once on HTTP port 3000 and once on HTTPS port 3443."

---

## Phase 3 — LIVE DEMO Part A: HTTP + Wireshark (~8 minutes)

### Step 3.1 — Start the HTTP server

1. Open **PowerShell**.
2. Run:
   ```powershell
   cd C:\Users\saadq\Projects\http-https-wireshark-demo
   npm run start:http
   ```
3. **Expected console output:**
   ```
   --- HTTP Demo Server (plaintext) ---
   Open: http://localhost:3000
   Wireshark filter: http || tcp.port == 3000
   ```
4. **Minimize PowerShell** — do not use it during the demo to show passwords.

**Say:**
> "I am starting our vulnerable demo application on HTTP port 3000. I am not an administrator on the server — I am only a passive attacker with Wireshark."

---

### Step 3.2 — Start Wireshark capture (HTTP)

1. Open **Wireshark** (or switch to it).
2. **File → New** if an old capture is open.
3. Double-click **Npcap Loopback Adapter** to start capture.
4. Confirm the packet counter increases.

**Say:**
> "I am now capturing all traffic on the loopback interface — the same path our login request will use on this computer."

---

### Step 3.3 — Perform the HTTP login

1. Open browser (Chrome or Edge).
2. Go to: **http://localhost:3000**
3. Confirm the page shows a red badge: **HTTP — Plaintext**.
4. Enter:
   - Username: `demo.student`
   - Password: `SuperSecret123!`
5. Click **Sign In**.
6. Success page appears — **ignore the server**; go straight to Wireshark.

**Say:**
> "The user thinks login succeeded. As an attacker, I never touched the server — I only captured packets. Let’s see if the password crossed the network in plaintext."

---

### Step 3.4 — Stop Wireshark capture

1. Click the **red Stop** square in Wireshark.
2. You should have dozens to hundreds of packets.

---

### Step 3.5 — Apply HTTP display filter

1. Click the filter bar at the top of the packet list.
2. Type exactly:
   ```
   http
   ```
3. Press **Enter**.
4. Packet list shrinks to HTTP-only traffic.

**If few or no packets appear**, try:
```
tcp.port == 3000
```

**Say:**
> "This filter shows only HTTP protocol packets related to our web traffic."

---

### Step 3.6 — Find the login POST packet

1. Scroll through the filtered list.
2. Look for a packet where the **Info** column contains:
   - `POST /login`  
   or
   - `POST` with destination port **3000**

3. Click that packet once.

4. In the middle pane (**Packet Details**), expand:
   - `Hypertext Transfer Protocol`
   - Look for **HTML Form URL Encoded** or form fields

**Say:**
> "This is the actual login request leaving the browser. Over HTTP, the form data is not encrypted."

---

### Step 3.7 — Reveal credentials (main WOW moment)

1. With the POST packet selected, **right-click** the packet.
2. Click **Follow** → **TCP Stream**.
3. A new window opens showing the full conversation in **red/blue** text.
4. Find a section like:

   ```http
   POST /login HTTP/1.1
   Host: localhost:3000
   Content-Type: application/x-www-form-urlencoded
   Content-Length: 48

   username=demo.student&password=SuperSecret123!
   ```

5. **Point at the last line** — read it clearly to the audience.

**Say:**
> "This is network sniffing — not server hacking. The username and password are visible in the TCP stream because HTTP does not encrypt the POST body. I never needed shell access to the server."

**This step is your proof.** If you cannot read `username=` and `password=` here, the HTTP demo failed — recapture with loopback running before login.

6. Close the TCP Stream window.

#### Alternate ways to show the same sniffing result (pick one)

**Method B — HTTP object list**

1. Menu **Statistics → HTTP → Requests**.
2. Find `POST /login` → note the request.
3. Shows credentials travel as a normal HTTP request (good for slides).

**Method C — Packet bytes**

1. Select the POST packet.
2. Bottom pane (**Packet Bytes**) → search (Ctrl+F) for `password`.
3. Highlight shows cleartext in the raw frame — still **network** evidence, not server logs.

**Method D — Right-click export**

1. Right-click POST packet → **Export Packet Bytes**.
2. Open in Notepad — audience sees the password is literally in the captured file.

---

### Step 3.8 — Optional quick filter for password string

1. In the main filter bar, type:
   ```
   http contains "password"
   ```
2. Press **Enter** — highlights packets containing the word `password`.

**Say:**
> "We can even search captures for the word password. On HTTP, that is trivial."

---

### Step 3.9 — Show fake attacker view (bonus, ~1 minute)

1. In browser, open: **http://localhost:3000/attacker-view.html**
2. Compare the red **HTTP capture** panel to what you just saw in Wireshark.

**Say:**
> "This is what an attacker’s screen might look like after sniffing — readable credentials."

---

### Step 3.10 — Save HTTP capture (for report/slides)

1. **File → Save As**
2. Name: `http-login-demo.pcapng`
3. Save in project folder or USB.

**Pause HTTP server:** In PowerShell, press **Ctrl + C**.

---

## Phase 4 — Theory bridge (slides 8–9, ~3 minutes)

### Step 4.1 — Real-world impact (Slide 8)

**Say:**
> "This is not theoretical. Credentials sent over HTTP on public networks can be stolen for account takeover, fraud, and compliance violations. Modern standards require encryption for login."

### Step 4.2 — How HTTPS helps (Slide 9)

**Say:**
> "HTTPS adds TLS on top of TCP. The TLS handshake establishes encryption keys. Application data — including our login form — is encrypted before it leaves the browser. Wireshark still records packets, but the payload should be unreadable without the private key."

---

## Phase 5 — LIVE DEMO Part B: HTTPS + Wireshark (~8 minutes)

### Step 5.1 — Clear Wireshark for a fair comparison

1. In Wireshark: **File → New** (do not save HTTP capture again if already saved).
2. Confirm packet list is empty.

**Say:**
> "I am starting a fresh capture so we only see HTTPS traffic."

---

### Step 5.2 — Start the HTTPS server

1. In **PowerShell** (HTTP server must be stopped):
   ```powershell
   cd C:\Users\saadq\Projects\http-https-wireshark-demo
   npm run start:https
   ```
2. **Expected output:**
   ```
   --- HTTPS Demo Server (encrypted) ---
   Open: https://localhost:3443
   ```

**Say:**
> "Same application, same login form — now protected by TLS on port 3443."

---

### Step 5.3 — Start Wireshark capture (HTTPS)

1. Double-click **Npcap Loopback Adapter** again.
2. Capture running.

---

### Step 5.4 — Perform the HTTPS login

1. Browser: **https://localhost:3443**
2. Browser shows security warning (self-signed certificate).

   **Do this live and explain:**
   - Chrome/Edge: **Advanced** → **Proceed to localhost (unsafe)**
   - Firefox: **Advanced** → **Accept the Risk and Continue**

   **Say:**
> "The browser warns us because this is a self-signed certificate for lab use only. In production, trusted Certificate Authorities sign real certificates."

3. Confirm green badge: **HTTPS — Encrypted**.
4. Login with same credentials: `demo.student` / `SuperSecret123!`
5. **Do not** check the server console. Go to Wireshark — the attacker only has the capture file.

---

### Step 5.5 — Stop capture

1. Click **red Stop** in Wireshark.

---

### Step 5.6 — Apply HTTPS / TLS filters

Try in order:

**Filter 1 — port only:**
```
tcp.port == 3443
```

**Filter 2 — TLS protocol:**
```
tls
```

Press **Enter** after each.

**Say:**
> "We still see traffic to port 3443, but the application layer is now TLS."

---

### Step 5.7 — Inspect TLS handshake (optional, 1 minute)

1. Click a packet labeled **Client Hello** or **Server Hello**.
2. In Packet Details, expand **Transport Layer Security**.
3. Show certificate info under Server Hello — **do not spend long here**.

**Say:**
> "The handshake negotiates encryption and presents the server certificate. This is visible — but it is not the password."

---

### Step 5.8 — Show encrypted application data (main comparison)

1. Click a packet labeled **Application Data** or **TLSv1.3 Application Data**.
2. In Packet Details, expand **TLS** section.
3. Show **Encrypted Application Data** — hex bytes, not readable text.

4. **Right-click** → **Follow** → **TCP Stream**.
5. Stream shows garbled / binary content — **no** `username=` or `password=`.

**Say:**
> "Same Wireshark, same attacker position, same login — but the password is inside encrypted records. Passive sniffing no longer reveals credentials."

---

### Step 5.9 — Prove password string is not in capture

1. Try filter:
   ```
   tcp.port == 3443 && frame contains "SuperSecret"
   ```
2. **Expected:** No packets (or empty result).

3. Compare to HTTP where `http contains "password"` found data.

**Say:**
> "Searching the capture for our password string fails on HTTPS. That is the protection we wanted to demonstrate."

---

### Step 5.10 — Side-by-side comparison (Slide 11)

Show audience (slides or live):

| What | HTTP (port 3000) | HTTPS (port 3443) |
|------|------------------|-------------------|
| Filter | `http` | `tls` or `tcp.port == 3443` |
| Follow TCP Stream | Readable `username=...&password=...` | Encrypted gibberish |
| Risk | Credentials exposed | Credentials protected in transit |

Full table: [COMPARISON.md](COMPARISON.md)

---

### Step 5.11 — Save HTTPS capture

**File → Save As** → `https-login-demo.pcapng`

**Stop HTTPS server:** Ctrl + C in PowerShell.

---

## Phase 6 — Closing (slide 12 + Q&A, ~3 minutes)

### Step 6.1 — Deliver conclusion

Use the [1-minute conclusion speech](#1-minute-conclusion-speech) below.

### Step 6.2 — Q&A preparation

| Likely question | Short answer |
|-----------------|--------------|
| Can HTTPS be hacked? | Yes, with MITM, malware, or server compromise — HTTPS protects **in transit**, not all threats. |
| Why did browser warn? | Self-signed cert in lab; production uses trusted CAs. |
| Can Wireshark decrypt HTTPS? | Only with private keys or SSLKEYLOGFILE — not in a normal passive attack. |
| Is capturing legal? | Only on networks you own or have **written permission** to test. |

---

## Slide outline (12 slides)

### Slide 1 — Title
**Password Exposure Over HTTP vs HTTPS**  
*Network Sniffing with Wireshark*  
Your name, course, date

**Talking points**
- Today we show why HTTPS matters using real packets, not theory alone.
- Everything runs locally; no cloud, no illegal sniffing.

---

### Slide 2 — Agenda
1. Threat model: passive attacker  
2. Lab setup  
3. HTTP login capture  
4. HTTPS login capture  
5. Comparison & conclusions  

**Talking points**
- Walk through story: attack → evidence → defense.

---

### Slide 3 — Threat model
- Attacker on same network (coffee shop Wi‑Fi, compromised LAN)
- Goal: steal login credentials **without** hacking the server
- Tool: Wireshark (passive capture)

**Talking points**
- No exploit needed if traffic is plaintext.
- Emphasize authorized lab only.

---

### Slide 4 — How HTTP works
- Browser sends `POST /login` with form body
- No encryption on application data
- Anyone on the path can read packets

**Talking points**
- HTTP is a delivery protocol, not a security protocol.

---

### Slide 5 — Lab architecture
```
[Browser] --HTTP:3000 or HTTPS:3443--> [Node.js Express]
                ^
                |
           [Wireshark capture]
```

**Talking points**
- Same app, two modes — only transport changes.

---

### Slide 6 — Demo part 1: HTTP
- Start Wireshark (loopback)
- `npm run start:http`
- Login at http://localhost:3000

**Talking points**
- Use fake credentials only.

---

### Slide 7 — Wireshark: HTTP evidence
- Filter: `http` or `tcp.port == 3000`
- Follow TCP Stream
- Screenshot: `username=...&password=...`

**Talking points**
- Point to exact line in stream — audience should see the password in plaintext.

---

### Slide 8 — Real-world impact
- Stolen sessions, account takeover, compliance violations
- Historical breaches involved cleartext or TLS stripping

**Talking points**
- HTTPS is baseline, not optional luxury.

---

### Slide 9 — How HTTPS / TLS helps
- TLS encrypts application data
- Certificate binds server identity (with trusted CA in production)

**Talking points**
- Self-signed cert in lab causes browser warning — production uses trusted CAs.

---

### Slide 10 — Demo part 2: HTTPS
- `npm run start:https`
- Same login form, https://localhost:3443

**Talking points**
- Same attacker, same Wireshark — different result.

---

### Slide 11 — Wireshark: HTTPS evidence
- Filter: `tls` or `tcp.port == 3443`
- Show Application Data encrypted
- Side-by-side with HTTP slide

**Talking points**
- Handshake visible; password is not.

---

### Slide 12 — Conclusion & Q&A
- HTTP = readable; HTTPS = encrypted in transit
- HTTPS does not solve all security problems
- Questions?

**Talking points** — see 1-minute speech below.

---

## Screenshot checklist for slides

| # | When to capture | What to show |
|---|-----------------|--------------|
| 1 | HTTP demo | Login page with **HTTP — Plaintext** badge |
| 2 | HTTP demo | Wireshark packet list with `http` filter + POST /login |
| 3 | HTTP demo | **Follow TCP Stream** with `username=demo.student&password=SuperSecret123!` |
| 4 | HTTP demo | Packet Details → HTTP → form fields (optional, in addition to TCP stream) |
| 5 | HTTPS demo | Browser certificate warning (explain self-signed) |
| 6 | HTTPS demo | Login page with **HTTPS — Encrypted** badge |
| 7 | HTTPS demo | Wireshark with `tls` filter + Application Data packet |
| 8 | HTTPS demo | TCP Stream showing encrypted / unreadable data |
| 9 | Comparison | Side-by-side HTTP vs HTTPS streams (one slide) |
| 10 | Bonus | `attacker-view.html` in browser |

---

## 1-minute conclusion speech

> "We built a simple login page and captured the same credentials twice with Wireshark. Over HTTP, the username and password appeared in plaintext in the POST body — anyone on the network path could read them without breaking into the server. Over HTTPS, TLS encrypted the application data; Wireshark still saw packets, but not the password. That is the core value of HTTPS: it protects confidentiality in transit. It does not replace strong passwords, secure coding, or user awareness, but it closes one of the easiest windows attackers use on untrusted networks. In production we always use HTTPS for authentication, enforce HSTS where possible, and never send real credentials over HTTP. Thank you — I'm happy to take questions."

---

## Demo timing (20-minute slot)

| Minutes | Activity | Document section |
|---------|----------|------------------|
| 0–3 | Slides 1–5 (intro + threat model) | Phase 2 |
| 3–11 | Live HTTP + Wireshark | Phase 3 |
| 11–14 | Slides 8–9 (impact + TLS theory) | Phase 4 |
| 14–18 | Live HTTPS + Wireshark | Phase 5 |
| 18–20 | Conclusion + Q&A | Phase 6 |

---

## Quick command reference (pin on desk)

```powershell
cd C:\Users\saadq\Projects\http-https-wireshark-demo

npm run start:http      # Port 3000 — http://localhost:3000
npm run start:https     # Port 3443 — https://localhost:3443
npm run generate-cert   # Only if certs folder is empty
```

**Wireshark filters:**
```
http                      # HTTP demo
tcp.port == 3000          # HTTP fallback
http contains "password"  # Find credential string (HTTP)

tls                       # HTTPS demo
tcp.port == 3443          # HTTPS fallback
```

---

## Emergency fixes during presentation

| Problem | Quick fix |
|---------|-----------|
| No loopback interface | Use Wi‑Fi adapter; browse to `http://YOUR_PC_IP:3000` |
| Port in use | `netstat -ano \| findstr :3000` then end task |
| No HTTP packets | Confirm URL is `http://` not `https://`; capture before login |
| HTTPS cert error blocks page | Advanced → proceed to localhost |
| Too many packets | Stop capture right after login; use filters immediately |

More help: [TROUBLESHOOTING.md](TROUBLESHOOTING.md)

---

## Ethics statement (read before Q&A)

> "This demonstration was performed only on my local machine with fake credentials. Unauthorized packet capture on networks you do not own or manage may be illegal. Wireshark is a defensive and educational tool — use it responsibly."
