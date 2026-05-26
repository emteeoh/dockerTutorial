# Part 0B: Laptop / Docker Desktop

This guide sets up Docker on your local machine and configures locally-trusted HTTPS
certificates so you get the full experience of the tutorial without needing a cloud
account.

**One difference from the AWS path:** your services will only be accessible from your
own machine, not from the internet. Everything else in the tutorial works the same way.

---

## 1. Install Docker Desktop

Go to [https://www.docker.com/products/docker-desktop/](https://www.docker.com/products/docker-desktop/)
and download the installer for your OS.

**Windows:**
- Run the installer. Accept the defaults.
- When asked about the backend, keep **Use WSL 2** selected.
- After install, launch Docker Desktop from the Start menu. Wait for it to finish
  starting (the whale icon in the system tray stops animating).

**Mac:**
- Open the `.dmg`, drag Docker to Applications, launch it.
- Click through the onboarding screens. Docker Desktop will ask for your password to
  install a helper — allow it.

Verify Docker is running by opening a terminal and running:

```bash
docker version
```

You should see both a Client and Server version listed.

---

## 2. Install mkcert

`mkcert` is a tool that creates SSL certificates your browser trusts, without going
through a certificate authority like Let's Encrypt. You will use it in Part 4 instead
of Let's Encrypt.

**Windows** (PowerShell, run as Administrator):

```powershell
winget install FiloSottile.mkcert
```

**Mac:**

```bash
brew install mkcert
```

If you do not have Homebrew: [https://brew.sh](https://brew.sh)

---

## 3. Create a local certificate authority

This installs a root CA into your browser's trust store. You only do this once:

```bash
mkcert -install
```

You may be prompted for your password. After this, any certificate you create with
`mkcert` will be trusted by your browser without warnings.

---

## 4. Create a wildcard certificate for localhost

```bash
mkdir -p ~/docker-tutorial/certs
cd ~/docker-tutorial/certs
mkcert "*.localhost"
```

This creates two files:
- `_wildcard.localhost.pem` — the certificate
- `_wildcard.localhost-key.pem` — the private key

You will tell Traefik where to find these in Part 4.

---

## A note on domain names

On the AWS path, interns use a real domain like `code.alice.duckdns.org`. On the laptop
path, you use `*.localhost` subdomains: `code.localhost`, `wiki.localhost`, etc.

Modern browsers resolve `*.localhost` to `127.0.0.1` without any DNS configuration.
Everything works the same way — you just cannot share a URL with someone else.

---

You are ready. Continue to [Part 1: Docker Fundamentals](part-1-fundamentals.md).
