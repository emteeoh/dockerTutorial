# Part 6: Uptime Kuma

Uptime Kuma is a monitoring dashboard. You point it at your services, and it checks
them on a schedule and shows you their status. When something goes down, it can notify
you.

This part is short — Uptime Kuma is easy to deploy. The point is to step back and look
at the stack you have built from the outside.

---

## Deploy it

`~/docker-tutorial/uptime-kuma/docker-compose.yml`:

```yaml
services:
  uptime-kuma:
    image: louislam/uptime-kuma:1
    container_name: uptime-kuma
    restart: unless-stopped
    volumes:
      - kuma-data:/app/data
    networks:
      - proxy
    labels:
      - "traefik.enable=true"
      - "traefik.http.routers.uptime-kuma.rule=Host(`monitor.TODO-YOUR-DOMAIN`)"
      - "traefik.http.routers.uptime-kuma.entrypoints=websecure"
      - "traefik.http.routers.uptime-kuma.tls.certresolver=letsencrypt"
      - "traefik.http.services.uptime-kuma.loadbalancer.server.port=3001"

volumes:
  kuma-data:

networks:
  proxy:
    external: true
```

Replace `TODO-YOUR-DOMAIN`. Laptop users: use `monitor.localhost` and the mkcert
approach.

```bash
cd ~/docker-tutorial/uptime-kuma
docker compose up -d
```

Open `https://monitor.your-domain.duckdns.org`. Create an admin account when prompted.

---

## Add monitors

Click **Add New Monitor** and add each of your services:

| Monitor type | Friendly name | URL |
|-------------|---------------|-----|
| HTTP(s) | code-server | `https://code.your-domain.duckdns.org` |
| HTTP(s) | Wiki.js | `https://wiki.your-domain.duckdns.org` |
| HTTP(s) | whoami | `https://whoami.your-domain.duckdns.org` |

Set the heartbeat interval to 60 seconds. After a minute or two, all monitors should
show green.

---

## Intentionally break something

Stop the wiki container:

```bash
cd ~/docker-tutorial/wiki
docker compose stop wiki
```

Wait 60–90 seconds and watch the Uptime Kuma dashboard. The Wiki.js monitor will turn
red. Start the wiki again:

```bash
docker compose start wiki
```

Watch it recover.

This is what monitoring is for: knowing when a service has failed before a user tells
you. In production you would configure Uptime Kuma to send you a Slack message or an
email when something goes down.

---

Continue to [Part 7: Node.js + Redis](part-7-nodejs-redis.md).
