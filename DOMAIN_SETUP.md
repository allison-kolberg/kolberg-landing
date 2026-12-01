# Putting the website live at kolberglegal.com

This guide connects the website to **kolberglegal.com**. The site is hosted for
free on **GitHub Pages**, and the domain stays at **Squarespace Domains**, where
you already manage it. Your email (`allison@kolberglegal.com`) uses the same
domain and keeps working throughout.

Plan for about 40 minutes. Most of that is waiting for changes to take effect.

## Before you start

- Sign in to **GitHub** and open the website's repository.
- Sign in to **Squarespace** and open **Domains → kolberglegal.com**.
- Have your phone nearby, so you can check the site over mobile data at the end.

## Step by step

### 1. Tell GitHub the site's address

In the GitHub repository, go to **Settings → Pages**. Under **Custom domain**,
type `kolberglegal.com` and click **Save**. GitHub shows a DNS check that fails
for now. That's expected, because the domain doesn't point at GitHub yet.

### 2. Screenshot your current DNS settings

In Squarespace, open **Domains → kolberglegal.com → DNS**. **Take a screenshot
of the whole page before you change anything.** If anything goes wrong later,
the screenshot lets you put things back exactly as they were.

### 3. Remove Squarespace's website records, and nothing else

Find the group called **Squarespace Defaults** and delete it. It contains:

- A records on `@` pointing to `198.185.159.x` or `198.49.23.x`
- a CNAME on `www` pointing to `ext-cust.squarespace.com`

**Leave every other record alone.** In particular, keep the **MX** records,
anything mentioning **Google** or **Google Workspace**, and the **TXT** records
(such as `spf` and `_domainkey`). Those keep your email working.

### 4. Add GitHub's records

Add these records in Squarespace:

| Type | Host | Value |
| --- | --- | --- |
| A | @ | `185.199.108.153` |
| A | @ | `185.199.109.153` |
| A | @ | `185.199.110.153` |
| A | @ | `185.199.111.153` |
| AAAA | @ | `2606:50c0:8000::153` |
| AAAA | @ | `2606:50c0:8001::153` |
| AAAA | @ | `2606:50c0:8002::153` |
| AAAA | @ | `2606:50c0:8003::153` |
| CNAME | www | `<owner>.github.io` (the GitHub account that owns the repository) |
| TXT | `_github-pages-challenge-<owner>` | the value GitHub shows you (see below) |

The **TXT** record proves to GitHub that you own the domain, so nobody else can
use it. To get its value, open your GitHub **Settings** (your profile, not the
repository) → **Pages** → **Add a domain**, enter `kolberglegal.com`, and copy
the host and value GitHub shows. Click **Verify** after you've added it.

### 5. Turn on HTTPS

Back in the repository's **Settings → Pages**, wait until the DNS check shows a
green tick, then tick **Enforce HTTPS**. The security certificate can take up to
an hour to be issued. DNS changes can take up to 48 hours to reach everyone,
though usually it's much faster.

### 6. Check that everything works

- Open `https://kolberglegal.com` on your laptop.
- Open `https://www.kolberglegal.com`. It should take you to
  `https://kolberglegal.com`.
- Open both on your phone with Wi-Fi turned **off**, so it uses mobile data.
- Send a test email to `allison@kolberglegal.com` and make sure it arrives.

### 7. Publish changes automatically

Once the site is live, we switch on automatic publishing. From then on, every
change you save in the editor appears on kolberglegal.com within a few minutes.

## If something goes wrong

- **The site loads only some of the time:** a Squarespace A record on `@` is
  still there. Delete any A record that isn't one of GitHub's four.
- **`www.kolberglegal.com` doesn't work:** check the `www` CNAME for a typo, and
  that it names the GitHub account that owns the repository.
- **Email stopped working:** put the MX and TXT records back from the screenshot
  you took in step 2.
- **"Enforce HTTPS" is greyed out:** the certificate isn't ready yet. Wait up to
  an hour and try again.

## Accounts you own

Keep these in your own name, with two-factor authentication turned on:

- [ ] **Squarespace Domains**: kolberglegal.com, with **auto-renew** on and a
      payment card that won't expire soon.
- [ ] **Squarespace account**: two-factor authentication on.
- [ ] **GitHub account**: two-factor authentication on, and the **recovery
      codes** saved somewhere safe (a password manager or printed).
- [ ] **The website's repository**: owned by your GitHub account, with us added
      as collaborators so we can help.
- [ ] **Google Workspace** (your email): two-factor authentication on.

If the repository moves to another GitHub account, re-save the custom domain in
**Settings → Pages** and update the `www` CNAME to the new owner.
