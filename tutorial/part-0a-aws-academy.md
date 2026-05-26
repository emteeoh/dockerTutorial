# Part 0A: AWS Academy Learner Lab

This guide gets you a running Ubuntu server on AWS with Docker installed. It takes about
30 minutes. After this, you follow the same Parts 1–7 as everyone else.

**One thing to know before you start:** The Learner Lab has a 4-hour session timer.
When it hits zero, your VM stops and you get a new public IP address next time. Your
data is safe — the disk persists — but you will need to restart the lab and grab the
new IP. The `ddns-updater` container you set up in Part 3 handles the DNS side of this
automatically.

---

## 1. Start the lab

1. Log in to [AWS Academy](https://awsacademy.instructure.com) and open your course.
2. Click **Modules → Learner Lab**.
3. Click **Start Lab**. Wait for the dot next to "AWS" to turn green (takes 1–2 min).
4. Click **AWS** to open the AWS Console.

---

## 2. Launch a VM

In the AWS Console:

1. Go to **EC2** (search for it in the top bar).
2. Click **Launch instances**.
3. Fill in:
   - **Name:** `docker-tutorial`
   - **AMI:** Ubuntu Server 24.04 LTS (64-bit x86) — this should be the default
   - **Instance type:** `t3.medium`
   - **Key pair:** Click *Create new key pair*, name it `docker-tutorial`, leave the
     defaults (RSA, .pem), click *Create*. The `.pem` file downloads automatically —
     keep it, you need it to SSH in.
4. Under **Network settings**, click **Edit**, then:
   - Leave the default VPC and subnet.
   - Under *Firewall (security groups)*, select **Create security group**.
   - Check **Allow SSH traffic from** → Anywhere.
   - Check **Allow HTTP traffic from the internet**.
   - Check **Allow HTTPS traffic from the internet**.
5. Under **Configure storage**, set the root volume to **20 GiB**.
6. Click **Launch instance**.

Wait about 60 seconds, then go to **EC2 → Instances** and find your instance. When
**Instance state** shows *running* and **Status check** shows *2/2 checks passed*,
you are ready.

Note your **Public IPv4 address** — you will use it in the next step.

---

## 3. Connect via SSH

**On Mac or Linux**, open a terminal:

```bash
chmod 400 ~/Downloads/docker-tutorial.pem
ssh -i ~/Downloads/docker-tutorial.pem ubuntu@<your-ip>
```

**On Windows**, open PowerShell or Windows Terminal:

```powershell
ssh -i "$env:USERPROFILE\Downloads\docker-tutorial.pem" ubuntu@<your-ip>
```

If you see a prompt like `ubuntu@ip-172-...:~$` you are in.

> **First connection:** SSH will ask "Are you sure you want to continue connecting?" —
> type `yes` and press Enter.

---

## 4. Install Docker

Run these commands one at a time:

```bash
curl -fsSL https://get.docker.com | sh
```

This runs Docker's official install script. It takes about a minute.

```bash
sudo usermod -aG docker ubuntu
newgrp docker
```

The first line adds your user to the `docker` group so you can run Docker without
`sudo`. The second line activates that change in your current shell session without
needing to log out.

Verify it worked:

```bash
docker version
```

You should see output showing both a Client and Server version. If you see
`permission denied`, log out and SSH back in.

---

## 5. Note your public IP

Every time you restart the lab, your public IP changes. Get it with:

```bash
curl -s ifconfig.me
```

You will need this when you set up DuckDNS in Part 3. For now, just know the command.

---

You are ready. Continue to [Part 1: Docker Fundamentals](part-1-fundamentals.md).
