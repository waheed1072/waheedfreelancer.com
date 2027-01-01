---
title: "How to Self-Host n8n for Free (Docker, Windows, VPS)"
description: "Run n8n on your own Windows laptop or a small server with Docker, keep it updated, back it up and avoid the usual setup errors."
date: "2026-12-28"
category: "Automation"
---

You can run n8n on your own computer without paying for a license. The install itself is a few commands. The trouble comes later, when an update goes wrong, or when you move to a new machine and n8n can't read any of your saved logins.

This guide covers how to self-host n8n for free on a Windows laptop with Docker, and how to do the same on a small rented server when you need it running all day. It also covers backups and updates, which are your job once you host it yourself. The steps come from the official documentation of n8n, Docker, Microsoft and Hostinger, checked on December 28, 2026.

On that date, n8n's documentation listed 3.7.6 as the stable version, so that's the number in the commands. Many older guides use `npm install n8n`. [That method ended with version 3.0](https://docs.n8n.io/changelog/v30-breaking-changes), so everything here uses Docker.

**In this article**

1. [Laptop, server or cloud](#laptop-server-or-cloud)
2. [What you need](#what-you-need)
3. [Install n8n on Windows with Docker](#install-n8n-on-windows-with-docker)
4. [Install n8n on a VPS](#install-n8n-on-a-vps)
5. [Make webhooks work](#make-webhooks-work)
6. [Back up your workflows](#back-up-your-workflows)
7. [Update safely](#update-safely)
8. [Fix common errors](#fix-common-errors)
9. [Common questions](#common-questions)

## Laptop, server or cloud

![Table comparing how to self host n8n for free on a laptop with a rented server and n8n Cloud](/images/blog/self-host-n8n-free-01.webp)

### When a laptop is enough

A laptop is fine for learning, for building workflows before you pay for anything, and for jobs you start yourself. It can also run a schedule, as long as the computer is awake at that time. A report due at 8:00 AM won't go out if the lid is closed, and you shouldn't count on n8n catching up later.

Some triggers work well from a laptop because n8n goes out and asks for new data. The Gmail trigger is one: it checks the mailbox every so often. Triggers that wait for another service to call you are different, and [the webhook section](#make-webhooks-work) explains why.

### When you need a server

Rent a server when the workflow has to run while you sleep, or when a website, a payment system or WhatsApp has to reach it. The usual choice is a VPS, a small virtual computer in a data center that you rent by the month.

A sensible order is to build on the laptop first, see whether you still use the workflow after two weeks, and then move it.

### What is free and what isn't

The Community edition has no license fee. n8n's [license FAQ](https://docs.n8n.io/n8n-community-license/community-license/license-faq) says you can use it free when you or people in your organization are the only ones who create and change workflows. You can also run workflows for clients on your own copy, as long as those clients have no access to it. Hosting n8n as a product where customers build their own workflows isn't allowed.

These things can still cost money:

- the server and the domain name, if you use them
- AI models, WhatsApp messages and other paid services your workflows call
- Docker Desktop, for bigger companies. It's free for personal use, and for businesses with [fewer than 250 employees and less than $10 million in annual revenue](https://docs.docker.com/subscription/desktop-license/)

The free edition also leaves out a few features, such as sharing workflows between users and single sign-on. Compare [the editions](https://docs.n8n.io/deploy/host-n8n/community-edition-features) if you're setting this up for a team. If you haven't settled on a tool yet, I compare the costs and limits in [n8n vs Make vs Zapier](/blog/n8n-vs-make-vs-zapier/).

## What you need

### Windows and WSL

Docker runs n8n inside a small Linux system, and Windows provides that through WSL, the Windows Subsystem for Linux. To install it, open PowerShell as administrator, run this and restart the computer:

```powershell
wsl --install
```

Microsoft's [install page](https://learn.microsoft.com/en-us/windows/wsl/install) says the command needs Windows 11, or Windows 10 version 2004 or later. Docker asks for newer releases: Windows 11 23H2 or Windows 10 22H2. After the restart, check the WSL version with `wsl --version`. Docker needs 2.1.5 or later.

### Docker Desktop

Docker Desktop is the program that starts and stops containers. A container is an app packed with everything it needs, so you don't have to install a database or a programming language for n8n.

Download it from [Docker's Windows page](https://docs.docker.com/desktop/setup/install/windows-install/) and choose WSL 2 during setup. The requirements on that page name the Pro, Enterprise and Education editions, and a separate note says Home can run Linux containers. The n8n container is a Linux one.

### Memory and disk space

n8n itself is light. Its documentation gives [320 MB to 2 GB of memory](https://docs.n8n.io/hosting/oem-deployment/prerequisites/) and 512 MB to 4 GB of database storage as a guide, and says memory matters more than processor speed.

Docker Desktop is the heavier part. It asks for a computer with 8 GB of RAM and hardware virtualization turned on. To check the second one, open Task Manager, click **Performance**, then **CPU**, and look for "Virtualization: Enabled". If it's off, you switch it on in the computer's BIOS settings.

Large files are what use up memory. A workflow that adds rows to a sheet needs very little, while one that opens a stack of big PDFs needs much more.

## Install n8n on Windows with Docker

### Starting Docker

Docker Desktop doesn't open by itself after the install. Search for Docker in the Start menu, open it, and accept the agreement. Then open an ordinary PowerShell window and run:

```powershell
docker version
```

You should see two blocks, Client and Server. If the Server block is missing, Docker is still starting. Wait a minute and try again.

n8n also offers a [one-line setup](https://docs.n8n.io/deploy/host-n8n/install-options/one-line-setup) that you run inside WSL. It adds extra services for its AI assistant, and n8n says it's for development and testing. The method below installs n8n alone, and you can see what each part does.

### Creating a data volume

Containers are meant to be thrown away and replaced. Your data must live somewhere else, and that place is called a volume:

```powershell
docker volume create n8n_data
```

This one step prevents the most painful beginner mistake. Without a named volume, your workflows can vanish with the container.

### First run and owner account

Paste this into PowerShell. The marks at the ends of the lines are backticks, which tell PowerShell that the command continues.

```powershell
docker run -d --name n8n --restart unless-stopped `
  -p 127.0.0.1:5678:5678 `
  -e GENERIC_TIMEZONE="America/New_York" `
  -e TZ="America/New_York" `
  -e N8N_ENFORCE_SETTINGS_FILE_PERMISSIONS=true `
  -v n8n_data:/home/node/.n8n `
  n8nio/n8n:3.7.6
```

Change the time zone in both places to your own, for example `Asia/Karachi` or `Europe/London`. n8n uses New York time if you leave it out.

![The parts of the docker run command: background and restart, port, time zone, data volume and version](/images/blog/self-host-n8n-free-02.webp)

The `127.0.0.1` part means only your own computer can open n8n. Docker's documentation warns that a port published without an address is [open to the outside world as well](https://docs.docker.com/engine/network/port-publishing/).

The first download takes a while. When it finishes, open `http://localhost:5678` in your browser. n8n asks for an email, a name and a password for the owner account. The password needs at least eight characters, with a number and a capital letter. This account exists only on your copy of n8n, so save the password in a password manager. "Forgot password" emails don't work until you have set up a mail server for n8n.

From now on, n8n starts whenever Docker Desktop does. To stop it yourself, use `docker stop n8n`, and to bring it back, `docker start n8n`.

Need an idea for the first workflow? I described [ten n8n workflows for small business](/blog/n8n-workflows-small-business/) step by step. Start with the form that fills a sheet.

## Install n8n on a VPS

This part needs some comfort with a Linux command line. n8n says the same in its own guide, and recommends its cloud version to people without server experience. A mistake here can expose your customers' data.

### Choosing a small server

Hostinger's guide to [VPS requirements for n8n](https://www.hostinger.com/ca/tutorials/n8n-vps-requirements) suggests at least 1 processor core, 2 GB of RAM and 20 GB of disk for light use, and 2 to 4 cores with 4 to 8 GB for a small business.

If you want to self-host n8n on Hostinger, there's a ready-made template that installs it in one click, at an address like `https://n8n.your-server-name`. The smallest plan on [its n8n page](https://www.hostinger.com/self-hosted-n8n) had 1 core and 4 GB of RAM. It was $4.99 a month, but you pay $119.76 for 24 months up front and it renews at $9.99 a month (checked on December 28, 2026). Compare the renewal prices when you look at any host.

With the template, you can skip to [webhooks](#make-webhooks-work). The rest of this section is for a plain Ubuntu server from any company.

### Docker Compose file

First install Docker with the [official Ubuntu steps](https://docs.docker.com/engine/install/ubuntu/). Then check that both of these print a version number:

```bash
docker --version
docker compose version
```

Make a folder for the setup, and create a random encryption key:

```bash
mkdir n8n && cd n8n
openssl rand -hex 32
```

n8n uses that key to lock your saved logins. Copy it into a password manager now. Then create a file called `.env` (`nano .env` opens an editor) with your own values:

```text
DOMAIN_NAME=example.com
SUBDOMAIN=n8n
GENERIC_TIMEZONE=America/New_York
SSL_EMAIL=you@example.com
N8N_VERSION=3.7.6
N8N_ENCRYPTION_KEY=paste-the-long-random-key-here
```

Set the key before the first start. n8n [won't start with a different key](https://docs.n8n.io/hosting/configuration/configuration-examples/encryption-key/) once it has a database. Run `chmod 600 .env` so other users on the server can't read the file.

Next, create `compose.yaml` in the same folder. It's a shorter version of [n8n's own Compose file](https://docs.n8n.io/deploy/host-n8n/install-options/use-a-cloud-provider/use-docker-compose), with the version, key and proxy settings added:

```yaml
services:
  traefik:
    image: traefik
    restart: always
    command:
      - "--providers.docker=true"
      - "--providers.docker.exposedbydefault=false"
      - "--entrypoints.web.address=:80"
      - "--entrypoints.web.http.redirections.entryPoint.to=websecure"
      - "--entrypoints.web.http.redirections.entrypoint.scheme=https"
      - "--entrypoints.websecure.address=:443"
      - "--certificatesresolvers.mytlschallenge.acme.tlschallenge=true"
      - "--certificatesresolvers.mytlschallenge.acme.email=${SSL_EMAIL}"
      - "--certificatesresolvers.mytlschallenge.acme.storage=/letsencrypt/acme.json"
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - traefik_data:/letsencrypt
      - /var/run/docker.sock:/var/run/docker.sock:ro

  n8n:
    image: n8nio/n8n:${N8N_VERSION}
    container_name: n8n
    restart: always
    ports:
      - "127.0.0.1:5678:5678"
    labels:
      - "traefik.enable=true"
      - "traefik.http.routers.n8n.rule=Host(`${SUBDOMAIN}.${DOMAIN_NAME}`)"
      - "traefik.http.routers.n8n.tls=true"
      - "traefik.http.routers.n8n.entrypoints=web,websecure"
      - "traefik.http.routers.n8n.tls.certresolver=mytlschallenge"
      - "traefik.http.middlewares.n8n.headers.STSSeconds=315360000"
      - "traefik.http.middlewares.n8n.headers.contentTypeNosniff=true"
      - "traefik.http.routers.n8n.middlewares=n8n@docker"
    environment:
      - N8N_ENFORCE_SETTINGS_FILE_PERMISSIONS=true
      - N8N_ENCRYPTION_KEY=${N8N_ENCRYPTION_KEY}
      - N8N_HOST=${SUBDOMAIN}.${DOMAIN_NAME}
      - N8N_PORT=5678
      - N8N_PROTOCOL=https
      - N8N_PROXY_HOPS=1
      - N8N_WEBHOOK_URL=https://${SUBDOMAIN}.${DOMAIN_NAME}/
      - NODE_ENV=production
      - GENERIC_TIMEZONE=${GENERIC_TIMEZONE}
      - TZ=${GENERIC_TIMEZONE}
    volumes:
      - n8n_data:/home/node/.n8n

volumes:
  n8n_data:
    name: n8n_data
  traefik_data:
```

![Diagram of the server: a visitor reaches Traefik on ports 80 and 443, which passes the request to n8n on port 5678 and the data volume](/images/blog/self-host-n8n-free-03.webp)

Traefik is the front door. It answers on the public ports, gets the security certificate and passes visitors to n8n. Keep the `127.0.0.1` in front of 5678. Ports that Docker publishes [bypass the ufw firewall](https://docs.docker.com/engine/install/ubuntu/), so a firewall rule alone wouldn't hide it.

This file uses SQLite, the small database built into n8n. It suits one person or a small team. For heavier production use, n8n recommends [PostgreSQL](https://docs.n8n.io/deploy/host-n8n/install-options/production-requirements).

### Domain and HTTPS

1. Where your domain is managed, add an **A** record. The name is `n8n` and the value is your server's IP address.
2. Open ports 80 and 443 in your hosting company's firewall.
3. In the `n8n` folder, check the file with `sudo docker compose config --quiet`. If it prints nothing, Docker can read the file.
4. Start everything:

```bash
sudo docker compose up -d
```

5. Open `https://n8n.example.com` with your own domain, and create the owner account immediately. Until you do, anyone who finds the address could create it first.

Wait until the A record works before step 4, because the certificate check needs to reach your server. If you haven't changed DNS records before, the section on [removing records that conflict](/blog/use-hostinger-domain-in-vercel/#removing-records-that-conflict) in my Hostinger guide shows where they are and what not to touch.

## Make webhooks work

A webhook is a web address that another service calls when something happens, such as a new order or a form entry.

### Why a laptop can't receive them

Your laptop's address, `localhost`, means "this computer". If you give `localhost:5678/webhook/orders` to a payment company, their server looks for n8n on itself. Your home router also blocks calls from outside, which is good for you in every other way.

![Two diagrams: an outside service cannot reach n8n on a laptop, but it can reach n8n on a server with a public address](/images/blog/self-host-n8n-free-04.webp)

You can still test a webhook on the laptop by calling it from the same laptop. For real calls, move the workflow to the server. Tunnel tools can give a laptop a public address for a while, but n8n describes its own tunnel option as [for development only](https://docs.n8n.io/hosting/installation/docker/).

### The webhook address setting

On a server, n8n sits behind Traefik and can't work out its public address alone. The `N8N_WEBHOOK_URL` line in the Compose file tells it. If the line is wrong, n8n shows addresses with `localhost` or port 5678 in them, and other services store the bad address.

Older guides call this setting `WEBHOOK_URL`. According to [n8n's proxy page](https://docs.n8n.io/deploy/host-n8n/configure-n8n/basic-configuration/configuration-examples/configure-webhook-urls-with-reverse-proxy), that name is deprecated since version 2.35.0. The same page asks for `N8N_PROXY_HOPS=1`, which is also in the file above.

To check it, add a Webhook node and look at its Production URL. It should start with `https://n8n.` and your domain. The production address answers only after you publish the workflow, so a "not registered" reply often means it's still a draft.

## Back up your workflows

There are two kinds of backup, and they save different things.

![Table showing what a workflow export and a full copy of the data volume each contain, including the encryption key](/images/blog/self-host-n8n-free-05.webp)

The commands below work in PowerShell and on the server. On Linux, put `sudo` in front if Docker asks for permission. They use the container name `n8n` and the volume name `n8n_data` from this guide. If you used a ready-made template, check your own names with `docker ps` and `docker volume ls`.

### Exporting workflows

This writes each workflow and each saved login to its own file, then copies the files out of the container:

```bash
docker exec -u node n8n n8n export:workflow --backup --output=/home/node/.n8n/export/workflows/
docker exec -u node n8n n8n export:credentials --backup --output=/home/node/.n8n/export/credentials/
docker cp n8n:/home/node/.n8n/export ./n8n-export
```

The double `n8n n8n` isn't a typing mistake. The first is the name of the container and the second is the program inside it.

The logins stay encrypted in these files. There is a `--decrypted` option that writes passwords as plain text. Avoid it unless you're moving to a copy with another key, and delete the files afterwards.

An export is handy for copying workflows between two machines. It doesn't include users, run history or the key, so [n8n's backup page](https://docs.n8n.io/deploy/host-n8n/keep-n8n-running/backup-and-restore) says it can't recover a full installation. For that, copy the whole volume while n8n is stopped:

```bash
docker stop n8n
docker run --rm -v n8n_data:/data -v "${PWD}:/backup" ubuntu tar czf /backup/n8n-data.tgz -C /data .
docker start n8n
```

You get one file, `n8n-data.tgz`, in the current folder. Move it to another device or a private cloud folder. A backup that sits on the same server disappears with the server.

### Saving the encryption key

n8n encrypts every saved login with one key. Lose it and you'll have to connect every account again, even if the database is perfect.

On the laptop, n8n made the key for you on the first start. Show it with:

```bash
docker exec -u node n8n cat /home/node/.n8n/config
```

Copy the `encryptionKey` value into your password manager. On the server, it's the value you put in `.env`, so keep a copy of that file too. Treat the volume backup as secret, because it holds the key and the logins together.

### Testing a restore

A backup you've never opened is a guess. Try it once, using a separate volume so the real one stays untouched. Run this in the folder that holds `n8n-data.tgz`:

```bash
docker volume create n8n_test
docker run --rm -v n8n_test:/data -v "${PWD}:/backup" ubuntu tar xzf /backup/n8n-data.tgz -C /data
docker run --rm -v n8n_test:/home/node/.n8n n8nio/n8n:3.7.6 unpublish:workflow --all
docker run -d --name n8n-test -p 127.0.0.1:5679:5678 -v n8n_test:/home/node/.n8n n8nio/n8n:3.7.6
```

Don't skip the third line. The copy contains your live workflows, and without that line both copies would run them. Customers could get the same email twice.

Open `http://localhost:5679`, sign in with your usual password and open a saved login to see that it loads. If you're testing a server backup, do this on your laptop, where you can open that address. Then clean up:

```bash
docker rm -f n8n-test
docker volume rm n8n_test
```

Read the volume name twice before you press Enter on that last one.

## Update safely

n8n suggests updating [at least once a month](https://docs.n8n.io/deploy/host-n8n/keep-n8n-running/update-n8n), so you never have to jump many versions at once.

### Reading release notes

Open the [release notes](https://docs.n8n.io/changelog/release-notes) and read from your version up to the new one. Version numbers have three parts. A change in the last part, such as 3.7.5 to 3.7.6, is bug fixes. The middle number means new features, and the first number means something may break.

Going from version 2 to 3 is that last kind. For example, unverified community nodes stop loading by default, code steps get 60 seconds instead of 300, and Slack triggers need a signing secret. n8n lists every item on its breaking changes page. If you're on version 2, read it before you change the number.

### Updating the container

Take the volume backup first, every time. Then, on the laptop, download the new version and replace the container. In these commands, `3.7.6` stands for the version you're moving to:

```powershell
docker pull n8nio/n8n:3.7.6
docker stop n8n
docker rm n8n
```

Now run the long `docker run` command from [the first run](#first-run-and-owner-account) again with the new number at the end. Your workflows are in the volume, so they come back. Keep that command in a text file, because you'll need it each time.

On the server, change `N8N_VERSION` in `.env` and run:

```bash
sudo docker compose pull
sudo docker compose down
sudo docker compose up -d
```

If you use the Hostinger template, follow [their update steps](https://www.hostinger.com/support/11767754-how-to-update-n8n-at-hostinger/), which work from a button in Docker Manager.

Afterwards, open two or three important workflows and run one by hand. Look at the list of executions the next morning as well.

A fixed number in the command matters here. If you use `n8nio/n8n` with no number, you get whatever is current on the day you pull, and later you may not know which version you had.

### Going back a version

Putting the old number back isn't enough. A new version often changes the database when it starts, and the older one may not understand the result. n8n's update page says that changing the tag doesn't reverse those changes.

So go back with the backup you took. Restore it into a new volume, and leave the broken one alone until you're sure:

```bash
docker stop n8n
docker rm n8n
docker volume create n8n_old
docker run --rm -v n8n_old:/data -v "${PWD}:/backup" ubuntu tar xzf /backup/n8n-data.tgz -C /data
```

On the laptop, start n8n with the old version number and `-v n8n_old:/home/node/.n8n`. On the server, put the old number in `.env`, change `name: n8n_data` to `name: n8n_old` in the Compose file, and run `sudo docker compose up -d`. Anything you changed after the backup is lost, which is a good reason to update on a quiet day.

## Fix common errors

Two commands answer most questions. The first shows whether n8n is running, and the second shows its last messages:

```bash
docker ps -a
docker logs --tail 50 n8n
```

| What you see | Likely cause | First thing to try |
|---|---|---|
| "port is already allocated" | Another program or an old container uses 5678 | Use a different port on the left side |
| Owner account screen appears again | n8n started with an empty volume | Check which volume is attached |
| "secure cookie" message | You opened n8n over plain http | Use `localhost`, or https on a server |
| Container name already in use | The old container is still there | `docker rm n8n`, then run again |
| "Mismatching encryption keys" | The key in `.env` isn't the original | Put the first key back |

### Port already in use

First look at `docker ps -a` for an older n8n container. If there isn't one, find the other program in PowerShell:

```powershell
netstat -aon | findstr :5678
```

The last number on the line is the process ID, which you can match in the Details tab of Task Manager.

You don't have to stop the other program. In `-p 127.0.0.1:5680:5678`, the left number is the port on your computer and the right one belongs to n8n. Change only the left number and add this line above the `-v` line, so n8n shows the right addresses:

```powershell
  -e N8N_WEBHOOK_URL="http://localhost:5680/" `
```

Then open `http://localhost:5680`.

### Lost data after a restart

If n8n greets you with the owner account screen, don't fill it in yet. The data is probably in another volume. List them, then see which one your container uses:

```bash
docker volume ls
docker inspect n8n --format "{{json .Mounts}}"
```

You should see `n8n_data` going to `/home/node/.n8n`. A typing mistake in the name makes Docker create a new empty volume without an error. Docker Compose can cause the same surprise. It [adds the project name in front](https://docs.docker.com/reference/compose-file/volumes/), so `n8n_data` becomes `n8n_n8n_data`, unless the file has a `name` line like the one above.

Remove the container, run it again with the right volume, and your work should be back. And never add `-v` to `docker compose down`. It deletes the volumes.

### Login page not loading

Give n8n a minute after a start or an update, then check the logs.

If the page says your server is configured to use a secure cookie, you've opened n8n through an address like `http://192.168.1.20:5678`. By default, n8n [only sends its login cookie over https](https://docs.n8n.io/hosting/configuration/environment-variables/security/). Use `localhost` on the same computer. On a server, use the https address. Some forum answers tell you to turn the setting off, but then your password travels unprotected.

On a server, work from the outside in. Run `nslookup n8n.example.com` and check that it shows your server's IP. Check that ports 80 and 443 are open. Then read `sudo docker compose logs traefik` for certificate errors.

If the page loads but you've lost the password, `docker exec -u node -it n8n n8n user-management:reset` followed by `docker restart n8n` brings back the owner setup screen. Workflows and logins stay, but [all other user accounts are deleted](https://docs.n8n.io/hosting/cli-commands/).

## Common questions

### Is self-hosted n8n really free?

The software is free for your own business use. A laptop setup can cost nothing at all. On a server, you pay for the server and usually a domain, and with either one you pay for any AI or messaging service you connect.

### Must my laptop stay on?

Yes, whenever a workflow should run. It must be awake and signed in, with Docker Desktop running. If that's a problem, use a server or n8n Cloud.

### How much RAM does n8n need?

n8n's own figure is 320 MB to 2 GB. In practice, plan for 8 GB on a Windows computer because of Docker Desktop, and at least 2 GB on a server. Large files need more.

### Is it safe to put n8n online?

It can be, if you look after it. n8n holds the logins to your email, sheets and customer data, so use https, a long password and two-factor authentication, and update it every month. Don't publish port 5678 to the internet. Add authentication to webhooks that accept outside data. n8n's [security checklist](https://docs.n8n.io/deploy/host-n8n/configure-n8n/security/security-checklist) covers the rest, and its `n8n audit` command looks for common problems.

## Start on the laptop

Install it on your own computer first, build one small workflow and do one test restore. An easy first one is to [connect n8n to Google Sheets](/blog/n8n-google-sheets-integration/) and read a list. If you still use it after a couple of weeks, rent a server and move it.

If you'd rather have someone set up n8n, build the workflows and show you how to run them, that's part of my [AI and n8n workflow automation service](/services/). [Send me a message](/contact/) with the apps you use and the job you want to automate.
