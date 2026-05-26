# Appendix: Oracle Cloud Free Tier

Oracle Cloud Infrastructure (OCI) offers an "Always Free" tier that gives you a
genuinely powerful permanent server — 4 CPU cores and 24 GB of RAM — at no cost,
indefinitely.

**Before you sign up:** OCI requires a valid credit or debit card for identity
verification. They place a small temporary hold (~$1) to verify the card is active.
The hold disappears within a few days and you are not charged for Always Free resources.
However, if you manually upgrade your account to a paid tier, or provision resources
beyond the free limits, you will be billed. Read the limits carefully before creating
anything.

If you are not comfortable providing a credit card, this appendix is not for you.

---

## What you get

| Resource | Always Free allowance |
|----------|-----------------------|
| Compute | Up to 4 ARM (Ampere A1) instances, 4 OCPUs + 24 GB RAM total |
| Storage | 200 GB block storage |
| Outbound data | 10 TB/month |
| Public IP | 1 reserved (static) IP |

The practical setup for one person: one VM with 4 OCPUs and 24 GB RAM — far more than
enough for this entire stack.

---

## ARM64 architecture

OCI's free compute is ARM-based (Ampere A1). This is a different CPU architecture from
the x86_64 machines used in AWS Academy. Almost all the images in this tutorial have
ARM64 support (`linux/arm64`), but if you try to add a new image later and it fails with
`exec format error`, check Docker Hub for an ARM64-compatible tag.

---

## Firewall: the common trap

OCI has a two-layer firewall that catches almost everyone:

1. **OCI Console firewall (Security Lists):** Go to *Networking → Virtual Cloud Networks
   → your VCN → Security Lists* and add ingress rules for TCP ports 22, 80, and 443
   from `0.0.0.0/0`.

2. **OS-level firewall:** OCI's Ubuntu images have `iptables` active by default. Even
   after opening the console firewall, you must also open the ports at the OS level:

   ```bash
   sudo iptables -I INPUT -p tcp --dport 80 -j ACCEPT
   sudo iptables -I INPUT -p tcp --dport 443 -j ACCEPT
   sudo netfilter-persistent save
   ```

   If you skip step 2, your containers will be "up" but unreachable from the internet.

---

## Idle reclamation

Oracle has been known to reclaim "idle" Always Free instances if CPU usage stays very
low for an extended period. A stack with code-server and a database running should
generate enough baseline activity to avoid this. If you are concerned, a small cron job
that runs a trivial computation every hour is a common community workaround.

---

## Everything else is the same

Once your OCI VM is running and Docker is installed (same `curl -fsSL https://get.docker.com | sh`
command), follow Parts 1–7 of this tutorial exactly as written. Use a DuckDNS domain
pointing at your OCI VM's reserved IP. Because the IP is static, you do not need
`ddns-updater` — but running it anyway does no harm.
