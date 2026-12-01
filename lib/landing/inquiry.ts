/**
 * Allison's published Google Form, "Informational Intake Form for KLA", which
 * the inquiry page embeds. Responses land in her Google Forms responses and
 * linked Sheet. Editing the form in Google Forms updates the page automatically.
 */

/** The live form's share link (what Allison sends people). */
export const INQUIRY_FORM_LINK = "https://forms.gle/ktt6DmYh7vxgn1nc6";

/** The same live form, in Google's embeddable view. */
export const INQUIRY_FORM_EMBED =
  "https://docs.google.com/forms/d/e/1FAIpQLSd-PgTjUBFI4ysSl5wHkK2wFf_Cc6W2Qtm7Zx2wdAmwYy3N-A/viewform?embedded=true";

/** The email visitors can use instead of the form. */
export const INQUIRY_EMAIL = "info@kolberglegal.com";

/** Subject line pre-filled in every email link on the site. */
export const INQUIRY_EMAIL_SUBJECT = "Request for information about KLA";

/** Email link that opens a new message to the firm with the subject filled in. */
export const INQUIRY_MAILTO = `mailto:${INQUIRY_EMAIL}?subject=${encodeURIComponent(INQUIRY_EMAIL_SUBJECT)}`;
