# Part 5: Wiki.js + PostgreSQL

You will deploy Wiki.js — a modern wiki application — backed by a PostgreSQL database.
This introduces two concepts that did not appear in the core path: containers that
depend on other containers, and what it actually means to persist data.

---

## Why two containers?

Wiki.js is a web application. Like most web applications, it does not store its data
itself — it stores it in a database. In production you run the application and the
database as separate processes. In Docker, you run them as separate containers.

They need to communicate. You will put them on their own Docker network, separate from
the `proxy` network Traefik uses. The wiki container reaches the database by its service
name — `db` — not by an IP address.

---

## Create the compose file

`~/docker-tutorial/wiki/docker-compose.yml`:

```yaml
services:
  wiki:
    image: requarks/wiki:2
    container_name: wiki
    restart: unless-stopped
    depends_on:
      - db
    environment:
      DB_TYPE: postgres
      DB_HOST: db
      DB_PORT: 5432
      DB_USER: wiki
      DB_PASS: TODO-CHOOSE-A-PASSWORD
      DB_NAME: wiki
    networks:
      - proxy
      - internal
    labels:
      - "traefik.enable=true"
      - "traefik.http.routers.wiki.rule=Host(`wiki.TODO-YOUR-DOMAIN`)"
      - "traefik.http.routers.wiki.entrypoints=websecure"
      - "traefik.http.routers.wiki.tls.certresolver=letsencrypt"
      - "traefik.docker.network=proxy"

  db:
    image: postgres:16
    container_name: wiki-db
    restart: unless-stopped
    environment:
      POSTGRES_USER: wiki
      POSTGRES_PASSWORD: TODO-CHOOSE-A-PASSWORD
      POSTGRES_DB: wiki
    volumes:
      - db-data:/var/lib/postgresql/data
    networks:
      - internal

volumes:
  db-data:

networks:
  proxy:
    external: true
  internal:
```

Fill in the `TODO` values:
- `TODO-CHOOSE-A-PASSWORD` — pick anything, use the same value in both places
- `TODO-YOUR-DOMAIN` — your DuckDNS subdomain

> **Laptop users:** replace the `certresolver` label with the mkcert approach from
> Part 4, and use `wiki.localhost` as the domain.

---

## Start it

```bash
cd ~/docker-tutorial/wiki
docker compose up -d
```

PostgreSQL starts first, then Wiki.js connects to it. Check logs:

```bash
docker compose logs -f wiki
```

Wait for a line containing `HTTP Server: HTTPS on port 3000` or `Wiki.js is ready`.
Then open `https://wiki.your-domain.duckdns.org`. Walk through the setup wizard.

---

## The persistence test

Create a page in your wiki. Write something on it. Then:

```bash
cd ~/docker-tutorial/wiki
docker compose stop wiki
docker compose start wiki
```

You stopped and restarted the Wiki.js container. Open the wiki. Your page is still
there.

Now do something more drastic:

```bash
docker compose down
docker compose up -d
```

`docker compose down` removes the containers entirely — not just stops them, deletes
them. Then `up -d` creates fresh ones. Open the wiki again. Your page is still there.

Why? Because the database data lives in the `db-data` **named volume**, not inside the
container. Named volumes persist independently of the containers that use them. Deleting
a container does not delete its volumes.

```bash
docker volume ls
```

You will see `wiki_db-data` in the list. That is where your wiki pages actually live.

---

## Two networks

Look at the `db` service: it is on the `internal` network only, not on `proxy`. That
means Traefik cannot see it, and neither can any container that is not in `internal`.
The database is not reachable from the internet.

The `wiki` service is on both networks: it can talk to the database via `internal` and
be reached by Traefik via `proxy`.

This is a standard pattern: services that should not be publicly accessible go on an
internal network. Only the containers that need to serve traffic join the proxy network.

---

Continue to [Part 6: Uptime Kuma](part-6-uptime-kuma.md).
