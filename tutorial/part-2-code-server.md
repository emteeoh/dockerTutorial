# Part 2: code-server

`code-server` is VS Code running as a web server inside a Docker container. Once it is
running, you access it in your browser and use it as your IDE for the rest of this
tutorial — editing compose files, running terminal commands, everything.

This is not a toy demo. A lot of developers run their actual development environment
this way: a server somewhere with code-server on it, accessible from any browser.

---

## Run code-server

```bash
docker run -d \
  --name code-server \
  -p 8080:8080 \
  -e PASSWORD=changeme \
  -v "$HOME/.config/code-server:/home/coder/.config" \
  -v "$HOME/docker-tutorial:/home/coder/project" \
  codercom/code-server:latest
```

Breaking this down:

| Flag | What it does |
|------|-------------|
| `--name code-server` | Gives the container a name so you can refer to it later |
| `-p 8080:8080` | Makes the IDE available at port 8080 |
| `-e PASSWORD=changeme` | Sets the login password |
| `-v "$HOME/.config/..."` | Persists VS Code settings between container restarts |
| `-v "$HOME/docker-tutorial:..."` | Mounts a directory from your machine into the container |

The `-v` flags are **volumes** — they connect directories on your machine to paths
inside the container. Anything you create inside `/home/coder/project` in the container
appears in `~/docker-tutorial` on your machine, and vice versa. When the container
stops and starts again, your files are still there.

> **Windows note:** If the volume mount causes an error, replace `$HOME` with your
> home path explicitly, e.g. `-v "C:\Users\yourname\docker-tutorial:/home/coder/project"`

---

## Open it in your browser

Go to `http://localhost:8080`. Enter the password `changeme`.

You should see a VS Code interface in your browser.

Open the integrated terminal: **Terminal → New Terminal** (or `` Ctrl+` ``).

Run a command to confirm you are inside the container:

```bash
hostname
```

The output is a random string — the container's ID. You are now working inside a
running Docker container.

---

## Work from here

From this point on, use the code-server terminal for all commands in this tutorial.
Edit files using the code-server editor. Your work lives in the `project` folder in the
left sidebar, which maps to `~/docker-tutorial` on your host machine.

In Part 4, you will give code-server a real domain name and HTTPS. For now, the raw
`http://localhost:8080` URL is fine.

---

## A quick note on what just happened

You ran a container that:
- Has VS Code built into it
- Serves it over HTTP
- Stores your settings and files outside itself (via volumes)

The container could be deleted and recreated and your work would survive — because the
data lives on your machine, not inside the container. This is the point of volumes.

If you run `docker ps` right now, you will see `code-server` listed with status `Up`.
You can stop it with `docker stop code-server` and start it again with
`docker start code-server`. Your files will still be there.

---

Continue to [Part 3: DuckDNS + ddns-updater](part-3-duckdns.md).
