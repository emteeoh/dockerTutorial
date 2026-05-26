# Docker Tutorial for Interns

## Definitions

- **INTERN** — a software development intern following this tutorial.
- **SESSION** — a single AWS Academy Learner Lab working period, capped at 4 hours,
  after which the VM stops and its public IP is released.
- **STACK** — the full set of Docker containers deployed as part of this tutorial.
- **CORE PATH** — Parts 1–4 of the tutorial; the minimum set that constitutes a
  successful learning outcome.
- **ENVIRONMENT** — the computing platform on which the INTERN runs Docker (AWS Academy
  Learner Lab or laptop).

---

## Problem Statement

Software development interns arrive with theoretical exposure to Docker from school but
little hands-on experience. The concepts — image vs. container, volumes, networking,
reverse proxying — are taught in class but do not stick. Without a guided, practical
exercise using real-world tools, interns remain unable to use Docker effectively during
their internship.

---

## Solution

A self-paced, hands-on tutorial hosted on a public GitHub repository. INTERNs deploy a
real container STACK — tools a developer could actually keep running after the tutorial
ends — giving the exercise immediate practical value beyond its educational purpose.

The tutorial is structured into 7 parts plus an appendix. The CORE PATH (Parts 1–4)
MUST be completable within a single AWS Academy SESSION. Parts 5–7 continue the
curriculum for INTERNs who finish early.

The AUTHOR is available asynchronously to answer questions but does not actively teach;
the document MUST be self-sufficient enough for an INTERN to proceed without waiting for
a response.

---

## User Stories

### INTERN — Environment Setup

1. As an INTERN, I want clear instructions for setting up my ENVIRONMENT before touching
   Docker, so that I can start the tutorial without supervisor help.
2. As an INTERN using AWS Academy, I want step-by-step VM provisioning instructions, so
   that I can get a running Ubuntu server without prior AWS experience.
3. As an INTERN using AWS Academy, I want to know that my public IP changes each SESSION,
   so that I understand why ddns-updater is part of the STACK.
4. As an INTERN on a laptop, I want instructions for installing Docker Desktop and
   mkcert, so that I can follow the tutorial without a cloud account.
5. As an INTERN on a laptop, I want locally-trusted HTTPS via mkcert, so that I
   experience the full SSL certificate flow without needing a public IP.

### INTERN — Docker Fundamentals

6. As an INTERN, I want to run `hello-world` and see Docker pull and execute an image,
   so that I understand the image pull and container lifecycle before anything complex.
7. As an INTERN, I want to run `traefik/whoami` and access it in a browser, so that I
   understand port mapping and see a real containerised web service working.
8. As an INTERN, I want the image-vs-container distinction explained after I have already
   run a container, so that the concept lands against lived experience rather than
   abstract description.
9. As an INTERN, I want fill-in-the-blank `docker-compose.yml` templates, so that I
   focus on understanding Docker concepts rather than YAML syntax.

### INTERN — code-server

10. As an INTERN, I want to deploy code-server and access a VS Code interface in my
    browser, so that I have a consistent cloud development environment.
11. As an INTERN, I want to do all remaining tutorial work inside code-server, so that
    I experience using a Docker container as a real development environment.
12. As an INTERN, I want code-server initially accessible on a raw port, so that I can
    start using it immediately before Traefik is configured.

### INTERN — DNS and ddns-updater

13. As an INTERN, I want to register a free DuckDNS subdomain, so that I can reach my
    services by name rather than by IP and port.
14. As an INTERN, I want the ddns-updater container to keep my DNS record current
    automatically, so that I do not need to manually update it when my SESSION IP changes.
15. As an INTERN, I want ddns-updater to be my first `docker-compose.yml`, so that I
    learn the compose workflow on a simple, single-container file before the STACK grows.

### INTERN — Traefik and HTTPS

16. As an INTERN, I want to understand what Traefik does before I configure it, so that
    the labels and entrypoints I write make conceptual sense.
17. As an INTERN, I want to deploy Traefik and move code-server behind it, so that I
    see host-based routing working in practice.
18. As an INTERN, I want a real subdomain with HTTPS on code-server, so that the
    ENVIRONMENT feels like a genuine production deployment.
19. As an INTERN, I want to use Let's Encrypt staging certificates during the tutorial,
    so that I understand the certificate issuance flow without hitting production rate
    limits.
20. As an INTERN, I want `traefik/whoami` reused as a Traefik routing target, so that a
    container introduced in Part 1 earns a second appearance and isn't forgotten.

### INTERN — Parts 5–7

21. As an INTERN, I want to deploy Wiki.js backed by PostgreSQL, so that I understand
    how containers communicate on a shared network and how state is persisted with
    volumes.
22. As an INTERN, I want to see wiki data survive a container restart, so that the
    concept of volume persistence becomes concrete rather than abstract.
23. As an INTERN, I want to deploy Uptime Kuma to monitor my running STACK, so that I
    understand how observability fits into a containerised system.
24. As an INTERN, I want to write a Dockerfile for a pre-written Node.js visit counter,
    so that I understand how to package an application as a custom Docker image.
25. As an INTERN, I want the Node.js app to connect to Redis using the container's
    service name, so that I understand Docker's internal DNS and container networking.
26. As an INTERN, I want to see the visit count increment in the browser, so that I
    have observable proof that Redis state is being written and read correctly.

### INTERN — General

27. As an INTERN, I want to know what each container does before I deploy it, so that
    each step builds my mental model rather than just giving me commands to copy.
28. As an INTERN, I want the introduction to set clear time expectations, so that I can
    pace myself and know that not finishing all 7 parts in one SESSION is normal.

### AUTHOR

29. As the AUTHOR, I want the tutorial to be runnable by a new cohort without
    modification, so that I do not need to update it each cycle.
30. As the AUTHOR, I want a companion GitHub repo with the pre-written Node.js app and
    a starter Dockerfile, so that INTERNs can clone it without writing application code.
31. As the AUTHOR, I want completed reference compose files stored in the repo alongside
    the blank templates, so that INTERNs have a correct solution to compare against if
    they get stuck.
32. As the AUTHOR, I want the tutorial to work across AWS Academy and laptop
    ENVIRONMENTs, so that all INTERNs can participate regardless of their situation.

---

## Implementation Decisions

### Repository Structure

The tutorial lives in a single public GitHub repository. It contains:
- The tutorial document (Markdown, one file per Part or a single structured file)
- Fill-in-the-blank `docker-compose.yml` templates, one per Part that introduces new
  services
- Completed reference compose files alongside each template
- The pre-written Node.js visit counter application
- A starter `Dockerfile` for the Node.js app with clearly marked blanks

### Document Structure

```
README / Introduction
  - What you will build
  - Time expectation (CORE PATH fits in one SESSION; Parts 5–7 continue if time allows)

Part 0: Environment Setup
  Chapter A: AWS Academy Learner Lab   ← primary
  Chapter B: Laptop / Docker Desktop   ← secondary (for INTERNs without Academy access)

Part 1: Docker Fundamentals
  - docker run hello-world
  - docker run traefik/whoami with port mapping
  - Image vs. container explained through what just happened

Part 2: Your Cloud IDE — code-server
  - Run on a raw port
  - Access in browser; work from here for all remaining Parts

Part 3: A Real Domain — DuckDNS + ddns-updater
  - Register a DuckDNS subdomain
  - First docker-compose.yml (ddns-updater only)

Part 4: The Proxy — Traefik + HTTPS       ← CORE PATH ends here
  - What Traefik does and why
  - Compose template adding Traefik and moving code-server behind it
  - Let's Encrypt staging certificate
  - Verify HTTPS in browser

Part 5: Persistence — Wiki.js + PostgreSQL
Part 6: Monitoring — Uptime Kuma
Part 7: Custom Images — Node.js + Redis

Appendix: Oracle Cloud Free Tier
  - Post-internship option for a permanent free server
  - Notes on ARM64 image availability and OCI firewall quirks
  - Credit card requirement noted prominently
```

### Environment Chapters

Part 0 has two mutually exclusive chapters. An INTERN follows exactly one. After Part 0,
both converge on the same Parts 1–7.

- **Chapter A (AWS Academy)**: provision a t3.medium (2 vCPU, 4 GB RAM) running Ubuntu
  24.04. Install Docker. Note that the public IP changes each SESSION; ddns-updater
  (introduced in Part 3) handles this automatically.
- **Chapter B (Laptop)**: install Docker Desktop. Install mkcert and create a local CA.
  In the Traefik section (Part 4), substitute mkcert-issued certificates for Let's
  Encrypt. Note that services are only accessible from the INTERN's own machine.

### The STACK

| Part | Service | Image | Purpose |
|------|---------|-------|---------|
| 1 | whoami | traefik/whoami | Diagnostics; reused as Traefik backend |
| 2 | code-server | codercom/code-server | Cloud IDE; meta-environment for rest of tutorial |
| 3 | ddns-updater | qmcgaw/ddns-updater | Keeps DuckDNS record pointing at current SESSION IP |
| 4 | Traefik | traefik | Reverse proxy; host-based routing and SSL termination |
| 5 | Wiki.js | requarks/wiki | Wiki application; demonstrates service + DB pattern |
| 5 | PostgreSQL | postgres | Persistent relational store for Wiki.js |
| 6 | Uptime Kuma | louislam/uptime-kuma | Health monitoring dashboard |
| 7 | visit-counter | (custom build) | Node.js app; demonstrates custom Dockerfile + Redis |
| 7 | Redis | redis | Key-value store; demonstrates internal container networking |

### DNS and SSL

- INTERNs register a free DuckDNS subdomain (requires a Google, GitHub, or Reddit
  account; no credit card).
- ddns-updater polls for IP changes and updates the record automatically.
- Let's Encrypt staging certificates MUST be used throughout the tutorial. Switching to
  production certificates is documented as an optional post-tutorial step.
- Laptop INTERNs use mkcert in place of DuckDNS and Let's Encrypt; they access services
  via `*.localhost` subdomains with locally-trusted certificates.

### Compose Templates

Each Part that introduces new services provides a `docker-compose.yml` template with
blanks marked as `# TODO:` comments. A completed reference file is provided in a
`/solutions` directory. INTERNs fill in the blanks; they do not write compose files from
scratch.

### Node.js Visit Counter

The application is pre-written and stored in the repository. It exposes `GET /` and
returns the current visit count, incrementing a Redis key on each request. INTERNs
write the `Dockerfile` and the `docker-compose.yml` service entry; they do not write
application code. The app connects to Redis using the Docker Compose service name, not
a hardcoded IP — this is the primary networking lesson of Part 7.

### code-server as Meta-Environment

code-server is deployed in Part 2 on a raw port. From that point forward, all
subsequent tutorial steps (editing templates, running `docker compose` commands, etc.)
are performed inside code-server. In Part 4, code-server is moved behind Traefik and
given a proper subdomain and HTTPS certificate, completing the meta-moment: the INTERN
is using a Docker container as their IDE to configure the Docker STACK that hosts it.

---

## Testing Decisions

This project produces documentation and companion code, not application software.
Validation is therefore manual and scenario-based.

### What makes a good validation

A good validation checks that an INTERN with no prior Docker experience can follow each
step without external help. It does not check implementation details of the STACK
(e.g., Traefik's internal routing table) — it checks observable outcomes (e.g., "HTTPS
loads in the browser without errors").

### Validation checklist (AUTHOR responsibility)

- The AUTHOR MUST complete a full end-to-end run of the CORE PATH in the AWS Academy
  ENVIRONMENT before releasing the tutorial to a new cohort.
- The AUTHOR SHOULD complete a full run of the laptop chapter on Windows before the
  first cohort that includes laptop INTERNs.
- All shell commands MUST be copy-pasteable without modification. No line wrapping, no
  ambiguous placeholder text.
- All `# TODO:` blanks in compose templates MUST be completable using only information
  present in the tutorial at the point they appear.
- The Node.js visit counter MUST build successfully with `docker compose up --build` and
  return an incrementing count in the browser.
- Completed reference compose files MUST be syntactically valid YAML and MUST produce a
  running STACK when used as-is.

---

## Out of Scope

- Terraform or any infrastructure-as-code tooling (explicitly deferred to a future
  tutorial)
- Kubernetes or any container orchestration platform
- Production hardening: real Let's Encrypt certificates, rootless Docker, resource
  quotas, firewall configuration
- Oracle Cloud Infrastructure (OCI) as a primary ENVIRONMENT (appendix only)
- Writing the Node.js application code (provided pre-written)
- CI/CD pipelines for the tutorial STACK
- Multi-tenant shared server setup; each INTERN uses their own ENVIRONMENT
- Windows Subsystem for Linux (WSL) internals; Docker Desktop abstracts this away

---

## Further Notes

- The tutorial runs approximately 3 times per year with 2–3 INTERNs per cohort.
- Two recurring INTERNs do not have AWS Academy access and will use the laptop chapter.
  They are described as resourceful; the laptop chapter need not over-explain.
- The 4-hour AWS Academy SESSION timer is the primary time constraint. The introduction
  MUST set this expectation clearly. If a SESSION expires mid-tutorial, the INTERN
  restarts the lab; ddns-updater handles the IP change automatically on next boot.
- Terraform was raised as a future teaching topic during planning; it is explicitly out
  of scope for this tutorial.
- The OCI appendix MUST prominently note the credit card requirement and the ARM64
  architecture difference before giving setup instructions.
