# Part 7: Node.js + Redis

Every container you have deployed so far came from a public image. In this part you
package your own application as a Docker image and connect it to Redis.

The application is a visit counter: every time someone loads the page, it increments a
number stored in Redis and returns the current count.

---

## Get the application

Clone the companion repository into your project directory:

```bash
cd ~/docker-tutorial
git clone https://github.com/TODO-ORG/TODO-REPO visit-counter
cd visit-counter
```

> The URL above will be updated with the actual repository address.

Look at `index.js`. It is a small Express app that connects to Redis and increments a
key called `visits` on every request. Read it — it should take about two minutes.

Now look at `Dockerfile`. It is a template with three blanks marked `# TODO:`.

---

## Write the Dockerfile

Open `Dockerfile` in code-server. It looks like this:

```dockerfile
# TODO: Choose a base image.
# Use the official Node.js image. Pin to a specific version, not "latest".
# Use the -alpine variant to keep the image small.
FROM TODO

WORKDIR /app

# TODO: Copy package files and install dependencies before copying source code.
# This ordering matters — it lets Docker cache the npm install layer.
COPY package*.json ./
RUN TODO

COPY . .

EXPOSE 3000

# TODO: Add the command to start the application.
CMD TODO
```

Fill in the three `TODO` sections:

1. **Base image:** `node:20-alpine`
2. **Install dependencies:** `npm install --production`
3. **Start command:** `["node", "index.js"]`

If you are unsure about any of these, look at the `package.json` to see what the start
script does, and check the
[Node.js Docker Hub page](https://hub.docker.com/_/node) for available tags.

---

## Write the compose file

`~/docker-tutorial/visit-counter/docker-compose.yml`:

```yaml
services:
  visit-counter:
    build: .
    container_name: visit-counter
    restart: unless-stopped
    depends_on:
      - redis
    environment:
      - REDIS_HOST=TODO
      - REDIS_PORT=6379
    networks:
      - proxy
      - internal
    labels:
      - "traefik.enable=true"
      - "traefik.http.routers.visit-counter.rule=Host(`counter.TODO-YOUR-DOMAIN`)"
      - "traefik.http.routers.visit-counter.entrypoints=websecure"
      - "traefik.http.routers.visit-counter.tls.certresolver=letsencrypt"
      - "traefik.docker.network=proxy"

  redis:
    image: redis:7-alpine
    container_name: visit-counter-redis
    restart: unless-stopped
    volumes:
      - redis-data:/data
    networks:
      - internal

volumes:
  redis-data:

networks:
  proxy:
    external: true
  internal:
```

Fill in `TODO-YOUR-DOMAIN`. For `REDIS_HOST`, use the service name — `redis`. That is
the hostname the `visit-counter` container will use to reach Redis.

---

## Build and run

```bash
cd ~/docker-tutorial/visit-counter
docker compose up -d --build
```

The `--build` flag tells Docker to build the image from your Dockerfile rather than
pulling a pre-built one. Watch the output — you will see each layer being built.

Check the logs:

```bash
docker compose logs visit-counter
```

You should see something like `Server listening on port 3000`.

Open `https://counter.your-domain.duckdns.org`. You should see:

```
Visits: 1
```

Refresh. The number increments. Open it in a second browser tab and refresh there too.
The counter is shared — it lives in Redis, not in the application process.

---

## What `build: .` means

When a service has `build: .` instead of `image: some-image`, Docker Compose looks for
a `Dockerfile` in the specified directory and builds the image locally. The resulting
image gets a generated name and is stored on your machine like any other image:

```bash
docker images
```

You will see `visit-counter` in the list. If you change `index.js` and want the changes
to take effect, run `docker compose up -d --build` again — it rebuilds the image and
recreates the container.

---

## Networking recap

The `redis` container is on the `internal` network only. The `visit-counter` container
is on both `proxy` and `internal`. This is the same pattern as Wiki.js and PostgreSQL
in Part 5: the application talks to the database over the internal network, and Traefik
reaches the application over the proxy network.

When `visit-counter` connects to Redis, it uses the hostname `redis` — the service name
from `docker-compose.yml`. Docker's internal DNS resolves that name to the Redis
container's IP on the `internal` network. You never need to know the actual IP.

---

## You are done

Your stack:

| Service | URL |
|---------|-----|
| code-server | `https://code.your-domain.duckdns.org` |
| Wiki.js | `https://wiki.your-domain.duckdns.org` |
| Uptime Kuma | `https://monitor.your-domain.duckdns.org` |
| Visit counter | `https://counter.your-domain.duckdns.org` |
| whoami | `https://whoami.your-domain.duckdns.org` |

All routed by Traefik. All on HTTPS. All running in Docker containers you configured
from scratch.

If you want to keep this running: as long as your AWS Academy session stays active,
it will. When you are done with the tutorial, you can stop the lab — your disk persists
and you can resume any time.

See the [Appendix](appendix-oci.md) if you are interested in running this on a
permanent free server after your internship ends.
