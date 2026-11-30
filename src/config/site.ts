/**
 * Business details used across the site (header, footer, contact, SEO schema,
 * order WhatsApp/email links). Change them here once.
 *
 * whatsapp: digits only, with country code, no "+" or spaces (e.g. "9779812345678").
 * Leave it empty to hide WhatsApp buttons.
 */
export const SITE: {
  name: string; url: string; email: string; whatsapp: string; phoneDisplay: string;
  city: string; country: string; facebook: string; instagram: string; defaultDescription: string;
} = {
  name: "Summit Nepali Coffee",
  url: "https://summitnepalicoffee.com",
  email: "summitnepalicoffee@gmail.com",
  whatsapp: "",
  phoneDisplay: "",
  city: "Kathmandu",
  country: "Nepal",
  facebook: "https://www.facebook.com/summitnepalicoffee/",
  instagram: "https://www.instagram.com/summitnepalicoffee/",
  defaultDescription:
    "Specialty Arabica from Kavre, Gorkha and Lamjung (1,200–1,600 masl), roasted to order in our own Nepal factory on a 15 kg commercial roaster. Retail and wholesale.",
};

export const whatsappLink = (text: string) =>
  SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}` : "";

export const mailtoLink = (subject: string, body: string) =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
