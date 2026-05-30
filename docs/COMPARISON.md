# HTTP vs HTTPS — Comparison Table

| Aspect | HTTP (port 3000) | HTTPS (port 3443) |
|--------|------------------|-------------------|
| **Transport** | Plain TCP | TCP + TLS (SSL) |
| **Data visibility on network** | Readable plaintext | Encrypted ciphertext |
| **Wireshark filter** | `http`, `tcp.port == 3000` | `tls`, `tcp.port == 3443` |
| **Credentials in capture** | Visible in POST body / TCP stream | Not visible without private keys |
| **Typical packet label** | `Hypertext Transfer Protocol` | `TLSv1.2` / `TLSv1.3 Application Data` |
| **Browser address bar** | `http://` — not secure | `https://` — padlock (with valid cert) |
| **Certificate** | None | Server presents certificate (self-signed in lab) |
| **Attack demonstrated** | Sniffing / passive eavesdropping | Sniffing yields no usable password |
| **Security impact** | High — any observer on path can steal credentials | Low for passive sniffing — protects confidentiality in transit |
| **What HTTPS does NOT fix** | — | Phishing, malware, weak passwords, server breaches, XSS |

## Plaintext vs encrypted (conceptual)

```
HTTP POST body on the wire:
  username=demo.student&password=SuperSecret123!

HTTPS Application Data on the wire:
  17 03 03 00 2a 8f 3c ... (encrypted — meaningless to attacker)
```

## Security impact summary

| Risk | HTTP | HTTPS |
|------|------|-------|
| Passive network sniffing (Wireshark) | Credentials exposed | Credentials protected |
| Man-in-the-middle without trust abuse | Trivial to read traffic | Attacker needs to break or bypass TLS |
| Compliance (PCI, modern web standards) | Unacceptable for login | Expected baseline |

## Teaching takeaway

Use **HTTP** in the lab to make the threat **visible**. Use **HTTPS** to show the **industry-standard control** for data-in-transit. Always pair with ethics: only capture networks you are authorized to test.
