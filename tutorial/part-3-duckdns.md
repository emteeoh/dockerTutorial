# Part 3: DuckDNS + ddns-updater

Right now, code-server is at `http://localhost:8080`. That works, but it is not how
production services are accessed. In Part 4 you will set up Traefik to route traffic by
domain name — `code.yourdomain.com` instead of `localhost:8080`. For that to work, you
need an actual domain name pointing at your server.

This part gets you that domain and keeps it up to date automatically.

> **Laptop users:** your services are not reachable from the internet, so you do not
> need DuckDNS. Skip to [the laptop note](#laptop-users) at the bottom of this page,
> then continue to Part 4.

---

## Register a DuckDNS subdomain

[DuckDNS](https://www.duckdns.org) is a free DNS service. You sign in with a Google,
GitHub, or Reddit account — no credit card.

1. Go to [duckdns.org](https://www.duckdns.org) and sign in.
2. Under **your domains**, type a subdomain name (e.g. `alice-docker`) and click
   **add domain**.
3. Your new domain is `alice-docker.duckdns.org`. Copy your **token** from the top of
   the page — you will need it in a moment.

Leave the current IP alone for now; `ddns-updater` will set it correctly.

---

## Your first Docker Compose file

Until now you have been using `docker run`. For anything more than one container,
`docker-compose.yml` is the better tool. It describes your containers as configuration
rather than as a command you have to remember.

In code-server, create a new folder called `ddns` inside your project, and create a
file called `docker-compose.yml` inside it. Use the template from the repository:

**`~/docker-tutorial/ddns/docker-compose.yml`**

```yaml
services:
  ddns-updater:
    image: qmcgaw/ddns-updater
    container_name: ddns-updater
    restart: unless-stopped
    ports:
      - "8000:8000"
    volumes:
      - ./data:/updater/data
    environment:
      - PERIOD=5m
      - HTTP_TIMEOUT=10s
      - PUBLICIP_FETCHERS=all
```

Now create the configuration file that tells ddns-updater which domain to update.
Create `~/docker-tutorial/ddns/data/config.json`:

```json
{
  "settings": [
    {
      "provider": "duckdns",
      "domain": "TODO: your-subdomain",
      "token": "TODO: your-duckdns-token",
      "ip_version": "ipv4"
    }
  ]
}
```

Replace both `TODO` values with your actual subdomain (just the part before
`.duckdns.org`) and your token.

Start it:

```bash
cd ~/docker-tutorial/ddns
docker compose up -d
```

Check the logs to confirm it is working:

```bash
docker compose logs -f
```

You should see lines mentioning your domain and a successful IP update. Press `Ctrl+C`
to stop following the logs — the container keeps running.

Back on duckdns.org, refresh the page. Your domain's IP address should now match your
server's public IP.

---

## What `docker compose` did differently

Compare `docker run` to `docker compose up -d`:

- `docker run` is imperative: "run this container with these flags right now."
- `docker compose up` is declarative: "make reality match this file."

When you run `docker compose up -d`, Docker reads `docker-compose.yml`, compares it to
what is already running, and creates or updates containers to match. Run it again and
nothing changes — it is already in the right state.

`restart: unless-stopped` means Docker will restart the container automatically if it
crashes, or when the server reboots — unless you explicitly stop it yourself.

---

## Laptop users

You do not need DuckDNS. On the laptop path, you use `*.localhost` subdomains, and your
browser resolves them to `127.0.0.1` automatically — no DNS service needed.

Skip the steps above. You will configure Traefik slightly differently in Part 4, using
the mkcert certificates you created in Part 0B.

---

Continue to [Part 4: Traefik + HTTPS](part-4-traefik.md).
