# Getting found on Google and in AI answers

The website itself is already set up for search engines and AI answer tools
(ChatGPT, Perplexity, Google AI Overviews). It publishes a sitemap, a robots
file that welcomes every crawler, and a short machine-readable description of
the firm and its attorney (address, email, practice areas, schools, LinkedIn).

What's left can't be done from the code. These steps happen in accounts in
your name. **Who:** Allison, or whoever manages the firm's Google account.
None of them have been done yet, and nobody on our side has tested them,
because they need your accounts.

## 1. Google Search Console (tells Google the site exists)

1. Go to **search.google.com/search-console** and sign in with the firm's
   Google Workspace account.
2. Click **Add property**, choose **Domain**, and enter `kolberglegal.com`.
3. Google shows a TXT record. Add it at **Squarespace Domains** → kolberglegal.com
   → **DNS** → **Custom records** (see [DOMAIN_SETUP.md](DOMAIN_SETUP.md)), then
   click **Verify** in Search Console. DNS can take up to an hour.
4. In the left menu open **Sitemaps**, enter `sitemap.xml`, and click **Submit**.

## 2. Bing Webmaster Tools (Bing, and the AI tools that use Bing)

1. Go to **bing.com/webmasters** and sign in.
2. Choose **Import from Google Search Console**. It copies the site and the
   sitemap over in one step.

## 3. Google Business Profile (the map listing for "lawyer near me")

Local searches lean on this profile more than on anything in the website.

1. Go to **business.google.com** and search for "Kolberg Law and Advisory".
   Claim the listing if it exists, or create it if it doesn't.
2. Use exactly these details, so they match the website:
   - Name: **Kolberg Law & Advisory**
   - Category: **Law firm** (add **Business attorney** as a second category)
   - Address: **1001 Bannock St. #1135, Denver, CO 80204**
   - Website: **https://kolberglegal.com/**
3. Google verifies by postcard, phone or video. Follow its prompts.

## 4. Keep LinkedIn consistent

On Allison's LinkedIn profile, list the firm as **Kolberg Law & Advisory**
and link it to **https://kolberglegal.com/**. Search engines treat matching
names and links across sites as evidence the details are right.

## Checking it worked (after the next publish)

- Open **search.google.com/test/rich-results**, enter `https://kolberglegal.com/`,
  and run the test. It should find a **LegalService** and a **Person** with no errors.
- A few days after step 1, Search Console's **Pages** report shows both pages
  (home and inquiry) as indexed.
