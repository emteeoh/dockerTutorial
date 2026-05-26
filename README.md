# Docker Tutorial

A hands-on tutorial for deploying a real container stack. By the end you will have a
cloud IDE accessible at a real HTTPS domain, a database-backed wiki, a monitoring
dashboard, and a custom-built web application — all running in Docker containers you
configured yourself.

## What you will build

| Part | What you deploy | What you learn |
|------|----------------|----------------|
| 1 | `hello-world`, `whoami` | Images, containers, port mapping |
| 2 | code-server | Running a real service; using a container as your IDE |
| 3 | ddns-updater | Docker Compose; automatic DNS updates |
| 4 | Traefik | Reverse proxying; host-based routing; HTTPS certificates |
| 5 | Wiki.js + PostgreSQL | Multi-container apps; volumes; data persistence |
| 6 | Uptime Kuma | Monitoring a running stack |
| 7 | Node.js + Redis | Custom Docker images; internal container networking |

Parts 1–4 are the core. Plan for about three and a half hours. Parts 5–7 continue if
you have time; if not, come back to them — nothing resets.

## Prerequisites

- Comfortable with the command line and SSH
- Git installed and a GitHub account
- No Docker experience required

## Start here

**Step 1 — Set up your environment.** Choose the guide that matches your situation:

- [Part 0A: AWS Academy Learner Lab](tutorial/part-0a-aws-academy.md) ← most people
- [Part 0B: Laptop / Docker Desktop](tutorial/part-0b-laptop.md)

**Step 2 — Follow Parts 1–7 in order**, starting with
[Part 1: Docker Fundamentals](tutorial/part-1-fundamentals.md).

---

> Questions? Ask your supervisor. Stuck on something weird? Google the exact error
> message — Docker errors are common and well-documented.
