# Putting the website live at kolberglegal.com

This guide connects the website to **kolberglegal.com**. The site is hosted for
free on **GitHub Pages**, and the domain stays at **Squarespace Domains**, where
you already manage it. Your email (`allison@kolberglegal.com`) uses the same
domain and keeps working throughout.

Plan for about an hour. Most of that is waiting for changes to take effect.

The order matters: first the website's repository (the project and its whole
history on GitHub) moves to **your** GitHub account, and only then is the domain
connected. That way everything is set up once, in your name.

In the steps below, **"your GitHub username"** means Allison's GitHub username:
the account that owns the repository after step 1.

## Before the meeting

- [ ] **Allison has a GitHub account** with two-factor authentication on, and
      knows her username. (Create one at github.com/signup if needed.)
- [ ] **The site can be published from Allison's account.** The repository is
      private, and GitHub only publishes sites from private repositories on a
      paid plan (**GitHub Pro** or a Team plan). Either Allison upgrades at
      **github.com/settings/billing**, or the repository is made public before
      going live. Decide this before the meeting.
- [ ] **Allison can sign in to Squarespace** (Domains), where kolberglegal.com
      is managed.
- [ ] Someone has a phone nearby, to check the site over mobile data at the end.
- [ ] *Not needed to go live:* is Allison's Google intake form ready to publish?
      That unlocks the website's inquiry form, which comes later.

## Step by step

### 1. Move the project to your GitHub account

*Done by the current owner (Nadia).* In the GitHub repository, go to
**Settings → General**, scroll to **Danger Zone**, click **Transfer
ownership**, and enter Allison's GitHub username. Allison then accepts from the
email GitHub sends her.

*Then Allison:* in the repository, open **Settings → Collaborators** and make
sure Nadia, Dani and Jared are listed. Invite anyone who is missing (click
**Add people**), so they can keep making changes to the site for you. Changes
to the domain and publishing settings stay with you, as the owner.

### 2. Switch on GitHub Pages

In the repository (now under your account), go to **Settings → Pages**. Under
**Build and deployment → Source**, choose **GitHub Actions**.

Then open the **Actions** tab, click **Deploy to GitHub Pages** on the left,
and click **Run workflow**. Wait until it shows a green tick (two or three
minutes) before moving on. If it fails, stop here and ask for help: nothing
has changed for visitors yet.

### 3. Lock the domain to your GitHub account

This proves to GitHub that kolberglegal.com is yours, so nobody else can ever
put a site on it.

1. Open your GitHub **Settings** (click your profile picture → **Settings**;
   your account, not the repository) → **Pages** → **Add a domain**. Enter
   `kolberglegal.com`. GitHub shows a **TXT** record: a host that starts with
   `_github-pages-challenge-` and a value.
2. In Squarespace, open **Domains → kolberglegal.com → DNS**, and add a **TXT**
   record with exactly that host and value. Don't change anything else yet.
3. Back in GitHub, click **Verify**. If it doesn't verify straight away, carry
   on and click **Verify** again later. It can take a while to be seen.

### 4. Tell GitHub the site's address

In the repository, go to **Settings → Pages**. Under **Custom domain**, type
`kolberglegal.com` and click **Save**. GitHub shows a DNS check that fails for
now. That's expected, because the domain doesn't point at GitHub yet.

### 5. Screenshot your current DNS settings

In Squarespace, open **Domains → kolberglegal.com → DNS**. **Take a screenshot
of the whole page before you change anything.** If anything goes wrong later,
the screenshot lets you put things back exactly as they were.

### 6. Remove Squarespace's website records, and nothing else

Find the group called **Squarespace Defaults** and delete it. It contains:

- A records on `@` pointing to `198.185.159.x` or `198.49.23.x`
- a CNAME on `www` pointing to `ext-cust.squarespace.com`

**Leave every other record alone.** In particular, keep the **MX** records,
anything mentioning **Google** or **Google Workspace**, and the **TXT** records
(such as `spf` and `_domainkey`), including the GitHub TXT record you added in
step 3. Those keep your email working and the domain locked to you.

### 7. Add GitHub's records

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
| CNAME | www | `<your GitHub username>.github.io` (if your username were `jsmith`, this would be `jsmith.github.io`) |

The TXT record that locks the domain to you was already added in step 3. If
GitHub still hasn't verified it, click **Verify** again in your GitHub
**Settings → Pages**.

### 8. Turn on HTTPS

Back in the repository's **Settings → Pages**, wait until the DNS check shows a
green tick, then tick **Enforce HTTPS**. The security certificate can take up to
an hour to be issued. DNS changes can take up to 48 hours to reach everyone,
though usually it's much faster.

### 9. Check that everything works

- Open `https://kolberglegal.com` on your laptop.
- Open `https://www.kolberglegal.com`. It should take you to
  `https://kolberglegal.com`.
- Open both on your phone with Wi-Fi turned **off**, so it uses mobile data.
- Send a test email to `allison@kolberglegal.com` and make sure it arrives.

### 10. Publish changes automatically

Once the site is live, we switch on automatic publishing. From then on, every
change you save in the editor appears on kolberglegal.com within a few minutes.

## If something goes wrong

- **The site loads only some of the time:** a Squarespace A record on `@` is
  still there. Delete any A record that isn't one of GitHub's four.
- **`www.kolberglegal.com` doesn't work:** check the `www` CNAME for a typo, and
  that it names the GitHub account that owns the repository.
- **Email stopped working:** put the MX and TXT records back from the screenshot
  you took in step 5.
- **"Enforce HTTPS" is greyed out:** the certificate isn't ready yet. Wait up to
  an hour and try again.
- **Pages settings say you need to upgrade, or make the repository public:**
  see the private-repository item in "Before the meeting".
- **GitHub says the domain is already taken or verified by another account:**
  sign in to the old account, open **Settings → Pages → Verified domains**, and
  remove kolberglegal.com there. Then verify it again in your account.

## Accounts you own

Keep these in your own name, with two-factor authentication turned on:

- [ ] **Squarespace Domains**: kolberglegal.com, with **auto-renew** on and a
      payment card that won't expire soon.
- [ ] **Squarespace account**: two-factor authentication on.
- [ ] **GitHub account**: two-factor authentication on, and the **recovery
      codes** saved somewhere safe (a password manager or printed).
- [ ] **The website's repository**: owned by your GitHub account, with Nadia,
      Dani and Jared added as collaborators so we can help.
- [ ] **Google Workspace** (your email): two-factor authentication on.

## If the repository ever moves again

Do these in this order, so there's never a moment when the domain is unclaimed:

1. In the **new** account, verify kolberglegal.com first (step 3, with the new
   account's TXT record).
2. Transfer the repository (step 1).
3. In the repository's **Settings → Pages**, check the source is still **GitHub
   Actions** and re-save the custom domain.
4. In Squarespace, change the `www` CNAME to `<new username>.github.io`.
5. In the **old** account's **Settings → Pages → Verified domains**, remove
   kolberglegal.com, and delete the old TXT record in Squarespace.
6. Update the links in the project's README (the "Open in GitHub Codespaces"
   button and the `git clone` address) to the new account.
