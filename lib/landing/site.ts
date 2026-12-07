/** Site identity shared by the page metadata, the sitemap, robots.txt and the structured data. */

/** The firm's name as it appears in the browser tab's site name and in link previews. */
export const SITE_NAME = "Kolberg Law & Advisory";

/** The firm's registered legal name, as printed in the legal notices. */
export const LEGAL_NAME = "Kolberg Law and Advisory PLLC";

/** Home-page title: the site name plus the words people search for. */
export const SEARCH_TITLE = `${SITE_NAME} | Fractional General Counsel in Denver`;

export const SITE_DESCRIPTION =
  "Kolberg Law and Advisory is a Denver-based firm providing fractional general counsel and transactional legal services to growth-stage companies, founders and investors.";

// Absolute site origin. Set SITE_URL in the host's environment if the site
// lives somewhere other than kolberglegal.com.
export const SITE_URL = (process.env.SITE_URL ?? "https://kolberglegal.com").replace(/\/+$/, "");

/** Absolute URL for a site path, always with a trailing slash (the Pages build serves `/inquiry/`). */
export function absoluteUrl(path: string): string {
  const trimmed = path.replace(/^\/+|\/+$/g, "");
  return trimmed ? `${SITE_URL}/${trimmed}/` : `${SITE_URL}/`;
}
