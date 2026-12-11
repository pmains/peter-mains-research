/**
 * Public contact form, hosted as a Cloudflare Worker.
 * The Worker holds the relay secret; this site only ever references this URL.
 * When forms.petemains.com is bound, change this one line.
 */
export const CONTACT_FORM_URL = "https://petemains-forms.peter-mains.workers.dev";
