/**
 * IPZOID site configuration.
 * Set the PUBLIC_* values in a `.env` file (see `.env.example`) before going live.
 */
export const SITE = {
  name: "IPZOID",
  tagline: "Redefining Legal Care",
  /** Digits only, international format, e.g. "919876543210". Empty until supplied. */
  whatsappNumber: (import.meta.env.PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, ""),
  whatsappMessage: "Hello IPZOID, I would like to discuss my requirement.",
  /** Form service endpoint (Formspree, Web3Forms, own API…) that emails the official business email. */
  formEndpoint: import.meta.env.PUBLIC_FORM_ENDPOINT ?? "",
  email: import.meta.env.PUBLIC_CONTACT_EMAIL || "[Insert official business email]",
  whatsappDisplay: import.meta.env.PUBLIC_WHATSAPP_DISPLAY || "[Insert official WhatsApp number]",
  location: "India",
  serviceReach: "India and International Markets",
};

export const whatsappHref = SITE.whatsappNumber
  ? `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(SITE.whatsappMessage)}`
  : "/contact#whatsapp";

export const NAV = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Services",
    href: "/intellectual-property",
    children: [
      { label: "Intellectual Property Rights", href: "/intellectual-property", icon: "verified" },
      { label: "Data Protection & Privacy", href: "/data-protection", icon: "shield_lock" },
      { label: "Corporate Legal Services", href: "/corporate-legal", icon: "contract" },
      { label: "ISO Compliance", href: "/iso-compliance", icon: "fact_check" },
    ],
  },
  { label: "Industries", href: "/industries" },
  { label: "Contact Us", href: "/contact" },
] as const;

export const FOOTER = {
  about:
    "IPZOID provides intellectual property, corporate legal, data protection, privacy and compliance consultancy support to businesses in India and international markets.",
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Intellectual Property Rights", href: "/intellectual-property" },
    { label: "Data Protection & Privacy", href: "/data-protection" },
    { label: "Corporate Legal Services", href: "/corporate-legal" },
    { label: "ISO Compliance", href: "/iso-compliance" },
    { label: "Industries We Serve", href: "/industries" },
    { label: "Contact Us", href: "/contact" },
  ],
  services: [
    { label: "Trademark Services", href: "/intellectual-property#trademark" },
    { label: "Patent Services", href: "/intellectual-property#patent" },
    { label: "Copyright Services", href: "/intellectual-property#copyright" },
    { label: "Corporate Legal Services", href: "/corporate-legal" },
    { label: "Data Protection", href: "/data-protection" },
    { label: "ISO Compliance", href: "/iso-compliance" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Use", href: "/terms-of-use" },
    { label: "Disclaimer", href: "/disclaimer" },
  ],
};
