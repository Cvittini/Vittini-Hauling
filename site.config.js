/**
 * Vittini Hauling — business details
 *
 * Edit this one file to update the website. After you change anything here,
 * run `npm run build` (or refresh the dev server) so the pages pick it up.
 *
 * Placeholders below are intentionally obvious. Replace every one before
 * you publish the site for customers.
 */

export const siteConfig = {
  businessName: "Vittini Hauling",
  tagline: "Local junk removal for York, Pennsylvania",

  /**
   * Public website address, including https:// and no trailing slash.
   * Used for canonical URLs, Open Graph tags, and the sitemap.
   * Replace the example.com placeholder with your real domain.
   */
  siteUrl: "https://www.example.com",

  phone: {
    /** Shown on the site. Placeholder — replace with the real number. */
    display: "(717) 555-0100",
    /** Used for tap-to-call links. Keep the +1 country code. */
    tel: "+17175550100",
  },

  /** Placeholder — replace with the real inbox. */
  email: "hello@example.com",

  /**
   * Placeholder hours. Replace with real hours, or a short note such as
   * "Call or request a quote for availability."
   */
  hours: "Hours to be announced",

  location: {
    city: "York",
    state: "PA",
    stateName: "Pennsylvania",
    zip: "17401",
    /** No street address yet. Leave blank until you want one published. */
    streetAddress: "",
  },

  /**
   * Towns and townships named on the site. Add or remove entries as needed.
   * York and ZIP 17401 are listed separately from this nearby-towns list.
   */
  nearbyTowns: [
    "West York",
    "East York",
    "Spring Garden Township",
    "Dallastown",
    "Seven Valleys",
    "Manchester",
    "Mount Wolf",
    "Dover",
    "Thomasville",
  ],

  seo: {
    title: "Junk Removal in York, PA | Vittini Hauling",
    description:
      "Vittini Hauling offers junk removal in York, PA 17401 and nearby towns including West York, East York, Dallastown, Dover, and Thomasville. Request a quote for furniture, appliances, cleanouts, and debris.",
  },

  form: {
    /**
     * Where the quote form should send requests.
     *
     * Leave this empty until you connect a form or email service.
     * While it is empty, the form still checks the fields in the browser,
     * then shows a confirmation with a pre-filled email the visitor can send.
     * Nothing is delivered to the business automatically.
     *
     * To wire it later, paste a form endpoint URL, for example:
     *   Formspree:  https://formspree.io/f/your-form-id
     *   Basin:      https://usebasin.com/f/your-form-id
     *   Getform:    https://getform.io/f/your-form-id
     *
     * The form POSTs JSON with these keys:
     *   name, phone, email, zip, description, preferredDate
     */
    endpoint: "",
  },
};

export default siteConfig;
