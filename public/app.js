(function () {
  const badge = document.getElementById('protocol-badge');
  const form = document.getElementById('login-form');
  if (!badge || !form) return;

  const isHttps = window.location.protocol === 'https:';
  badge.textContent = isHttps ? 'HTTPS — Encrypted' : 'HTTP — Plaintext';
  badge.classList.add(isHttps ? 'https' : 'http');
})();
