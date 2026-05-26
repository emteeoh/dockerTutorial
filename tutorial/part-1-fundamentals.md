# Part 1: Docker Fundamentals

In this part you run two containers, visit them in a browser, and learn what Docker is
actually doing. No configuration files yet — just commands and observation.

---

## Your first container

Run this:

```bash
docker run hello-world
```

You will see output like this:

```
Unable to find image 'hello-world:latest' locally
latest: Pulling from library/hello-world
...
Hello from Docker!
```

Docker just did several things in sequence:

1. Looked for an image called `hello-world` on your machine. Didn't find one.
2. Downloaded it from Docker Hub (Docker's public image registry).
3. Created a container from that image and started it.
4. The container ran, printed its message, and exited.

Run it again:

```bash
docker run hello-world
```

This time there is no "Pulling from library/hello-world" line — the image is already
on your machine, so Docker skips the download.

### Images and containers

This is the distinction that trips people up:

An **image** is a read-only snapshot: the application code, its dependencies, and its
filesystem, all bundled together. Think of it as a template. It sits on disk and does
nothing by itself.

A **container** is a running instance of an image. When you run `docker run hello-world`,
Docker creates a new container from the `hello-world` image, starts it, and in this
case the container exits immediately after printing its message.

You can create many containers from the same image, just like you can open the same
document in multiple windows. Each container is independent.

See the images you have downloaded:

```bash
docker images
```

See all containers, including ones that have already exited:

```bash
docker ps -a
```

You will see one or two `hello-world` containers in the list with status `Exited`.
They are not running, but they still exist. Clean them up:

```bash
docker container prune
```

---

## A container that stays running

`hello-world` exits as soon as it is done. Most containers run a server and stay up.
Try this one:

```bash
docker run -d -p 8080:8080 traefik/whoami
```

Two new flags:
- `-d` — run in the background (detached mode), so your terminal is not blocked
- `-p 8080:8080` — map port 8080 on your machine to port 8080 inside the container

Open your browser and go to `http://localhost:8080`. You will see something like:

```
Hostname: a3f2c1...
IP: 172.17.0.2
GET / HTTP/1.1
Host: localhost:8080
...
```

That is `traefik/whoami` — a tiny server that reports everything it knows about the
request it just received. It is not useful as an application, but it is extremely useful
for testing — you will see it again when you set up Traefik in Part 4.

Check that Docker sees it running:

```bash
docker ps
```

You will see one container with status `Up`. Note the container ID in the first column.

Stop it:

```bash
docker stop <container-id>
```

You only need to type the first few characters of the ID — enough to be unique.

---

## What you know now

- `docker run <image>` downloads an image if needed and starts a container from it.
- Images are snapshots; containers are running instances.
- `-d` runs a container in the background.
- `-p host:container` makes a container's port reachable from your machine.
- `docker ps` shows running containers; `docker ps -a` shows all of them.
- `docker stop <id>` stops a running container.

That is enough to understand everything that follows. In the next part you will run
your first genuinely useful container.

---

Continue to [Part 2: code-server](part-2-code-server.md).
