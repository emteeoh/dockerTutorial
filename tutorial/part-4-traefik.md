# Part 4: Traefik + HTTPS

This is the core of the tutorial. You will deploy Traefik, move code-server behind it,
and end up with `https://code.yourdomain.duckdns.org` serving your IDE with a real
HTTPS certificate.

---

## What Traefik does

Right now, if you had three services — code-server, a wiki, and a monitoring dashboard —
you would reach them at `localhost:8080`, `localhost:8081`, and `localhost:8082`. That
works but it does not scale, and it requires exposing many ports to the internet.

Traefik is a **reverse proxy**: it sits in front of all your containers, listens on
ports 80 and 443, and routes incoming requests to the right container based on the
domain name.

```
Internet
    │
    ▼
Traefik :443
    ├── code.yourdomain.com  →  code-server container
    ├── wiki.yourdomain.com  →  wiki container
    └── monitor.yourdomain.com  →  uptime-kuma container
```

Traefik also handles SSL certificates automatically. You tell it your domain and email
address, and it talks to Let's Encrypt to get a certificate — no manual certificate
management.

It discovers what containers to route to by reading **labels** you attach to each
container. You will see those in the compose file below.

---

## Create the Traefik compose file

In code-server, create `~/docker-tutorial/traefik/docker-compose.yml`.

> **Template note:** Fill in every `TODO` before running this file. Items marked
> `# TODO:` must be replaced with your actual values.

```yaml
services:
  traefik:
    image: traefik:v3.0
    container_name: traefik
    restart: unless-stopped
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock:ro
      - ./data/traefik.yml:/traefik.yml:ro
      - ./data/acme.json:/acme.json
    networks:
      - proxy
    labels:
      - "traefik.enable=true"
      - "traefik.http.routers.dashboard.rule=Host(`traefik.TODO-YOUR-DOMAIN`)"
      - "traefik.http.routers.dashboard.service=api@internal"
      - "traefik.http.routers.dashboard.entrypoints=websecure"
      - "traefik.http.routers.dashboard.tls.certresolver=letsencrypt"

  whoami:
    image: traefik/whoami
    container_name: whoami
    restart: unless-stopped
    networks:
      - proxy
    labels:
      - "traefik.enable=true"
      - "traefik.http.routers.whoami.rule=Host(`whoami.TODO-YOUR-DOMAIN`)"
      - "traefik.http.routers.whoami.entrypoints=websecure"
      - "traefik.http.routers.whoami.tls.certresolver=letsencrypt"

networks:
  proxy:
    name: proxy
```

Now create the static configuration file at
`~/docker-tutorial/traefik/data/traefik.yml`:

```yaml
entryPoints:
  web:
    address: ":80"
    http:
      redirections:
        entrypoint:
          to: websecure
          scheme: https
  websecure:
    address: ":443"

providers:
  docker:
    exposedByDefault: false

certificatesResolvers:
  letsencrypt:
    acme:
      email: "TODO-YOUR-EMAIL"
      storage: /acme.json
      caServer: "https://acme-staging-v02.api.letsencrypt.org/directory"
      tlsChallenge: {}

api:
  dashboard: true
```

Create the file that Let's Encrypt uses to store your certificates, and lock down its
permissions (Let's Encrypt will refuse to use it otherwise):

```bash
mkdir -p ~/docker-tutorial/traefik/data
touch ~/docker-tutorial/traefik/data/acme.json
chmod 600 ~/docker-tutorial/traefik/data/acme.json
```

Fill in your values:
- In `docker-compose.yml`: replace all three `TODO-YOUR-DOMAIN` occurrences (dashboard,
  whoami) with your DuckDNS subdomain, e.g. `traefik.alice-docker.duckdns.org`,
  `whoami.alice-docker.duckdns.org`
- In `traefik.yml`: replace `TODO-YOUR-EMAIL` with your email address

---

## Start Traefik

```bash
cd ~/docker-tutorial/traefik
docker compose up -d
```

Check the logs:

```bash
docker compose logs traefik
```

You should see lines mentioning `Starting provider` and `Traefik version`. If you see
errors, check that `acme.json` exists and has permissions `600`.

Wait 30–60 seconds for the Let's Encrypt staging certificate to be issued, then visit
`https://traefik.your-domain.duckdns.org`. Accept the staging certificate warning. You
will see the Traefik dashboard showing the routers and services it has discovered.

Then visit `https://whoami.your-domain.duckdns.org`. Your browser will show a certificate warning
— this is expected with staging certificates. Click through it. You should see the
whoami output.

> **What is a staging certificate?** Let's Encrypt has strict rate limits on production
> certificates. The staging environment issues certificates that work the same way but
> are not trusted by browsers by default. Once your setup is working, you can switch to
> production certificates by removing the `caServer` line from `traefik.yml`.

---

## Move code-server behind Traefik

Right now code-server is running as a standalone container from Part 2. Stop it:

```bash
docker stop code-server
docker rm code-server
```

Create `~/docker-tutorial/code-server/docker-compose.yml`:

```yaml
services:
  code-server:
    image: codercom/code-server:latest
    container_name: code-server
    restart: unless-stopped
    environment:
      - PASSWORD=changeme
    volumes:
      - "$HOME/.config/code-server:/home/coder/.config"
      - "$HOME/docker-tutorial:/home/coder/project"
    networks:
      - proxy
    labels:
      - "traefik.enable=true"
      - "traefik.http.routers.code-server.rule=Host(`code.TODO-YOUR-DOMAIN`)"
      - "traefik.http.routers.code-server.entrypoints=websecure"
      - "traefik.http.routers.code-server.tls.certresolver=letsencrypt"

networks:
  proxy:
    external: true
```

Replace `TODO-YOUR-DOMAIN` with your DuckDNS subdomain.

Notice two things:
1. No `ports:` section — code-server is no longer directly exposed. All traffic goes
   through Traefik.
2. `networks: proxy: external: true` — this container joins the same `proxy` network
   that Traefik is on. Containers on the same network can reach each other by service
   name. Traefik finds code-server on this network and routes to it.

Start it:

```bash
cd ~/docker-tutorial/code-server
docker compose up -d
```

Wait 30–60 seconds, then open `https://code.your-domain.duckdns.org`. Accept the
staging certificate warning. You should see the code-server login screen.

Log in with `changeme`. You are now using code-server — a Docker container — accessed
over HTTPS via a real domain name, with routing handled by Traefik.

---

## Laptop users: Part 4 differences

Instead of Let's Encrypt, you use the mkcert certificate you created in Part 0B.

In `traefik.yml`, replace the `certificatesResolvers` section entirely with:

```yaml
tls:
  certificates:
    - certFile: /certs/_wildcard.localhost.pem
      keyFile: /certs/_wildcard.localhost-key.pem
```

And add a volume to the Traefik service in `docker-compose.yml`:

```yaml
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock:ro
      - ./data/traefik.yml:/traefik.yml:ro
      - ~/docker-tutorial/certs:/certs:ro
```

In your container labels, use `*.localhost` subdomains:

```yaml
      - "traefik.http.routers.code-server.rule=Host(`code.localhost`)"
```

And remove the `certresolver` label — Traefik will use the certificate you provided.

Your services will be at `https://code.localhost`, `https://whoami.localhost`, etc.

---

## What you have built

You now have:
- A reverse proxy that routes HTTPS traffic to the right container by domain name
- An SSL certificate issued automatically (via Let's Encrypt or mkcert)
- code-server accessible at a real HTTPS URL
- A shared Docker network (`proxy`) that future containers will join

This is the architecture that the remaining parts build on. Every new service you add
joins the `proxy` network and gets a Traefik label pointing to its domain.

---

> **This is the end of the Core Path.** If your session is running low on time, stop
> here. Your stack will keep running. When you come back, start a new session, grab
> your new public IP — ddns-updater will have already updated DNS — and SSH back in.
> Everything will be where you left it.

---

Continue to [Part 5: Wiki.js + PostgreSQL](part-5-wikijs.md).
