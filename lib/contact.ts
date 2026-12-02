/** UBA's official contact details: the single source for the Contact page and footer. */
export const CONTACT = {
  officeLabel: "Central Office",
  address: "112-B, TECH Society, Lahore, Pakistan",
  phone: "042-35293799",
  phoneHref: "tel:+924235293799",
  email: "info@uba.org.pk",
  web: "www.uba.org.pk",
  webHref: "https://www.uba.org.pk",
};

/** UBA's office email addresses, shown on the Contact page. */
export const EMAILS: { label: string; address: string; for: string }[] = [
  { label: "General enquiries & membership", address: "info@uba.org.pk", for: "Information, membership and joining UBA" },
  { label: "Office of the Chairman", address: "chairman@uba.org.pk", for: "Correspondence for the Chairman" },
  { label: "Secretariat", address: "secretariat@uba.org.pk", for: "Meetings, letters, chapters and administration" },
  { label: "Elections", address: "elections@uba.org.pk", for: "FPCCI and other business-community elections" },
  { label: "Media & press", address: "media@uba.org.pk", for: "Press enquiries, interviews and statements" },
];

/**
 * UBA's official social accounts. An entry with an empty href is not shown,
 * so add the address here and the icon appears in the footer and Contact page.
 */
export const SOCIALS: { network: "facebook" | "instagram" | "x" | "linkedin"; label: string; href: string }[] = [
  { network: "facebook", label: "Facebook", href: "https://www.facebook.com/profile.php?id=61596398227119" },
  { network: "instagram", label: "Instagram", href: "https://www.instagram.com/unitedbusinessalliance" },
  { network: "x", label: "X", href: "https://x.com/PakBusalliance" },
  { network: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/unitedbusinessalliance" },
];

export const MAP_URL ="https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(CONTACT.address);
