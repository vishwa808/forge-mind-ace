export const site = {
  name: "A² Innovations",
  alternateName: "A Square Innovations",
  legalName: "A Square Innovations Pvt Ltd",
  tagline: "Forge the Mind. Rule the Machine.",
  established: 2026,
  city: "Chennai, Tamil Nadu",
  country: "India",
  domain: "https://www.asquareinnovations.in",

  // Leave blank until provided. UI hides any field that is empty.
  contact: {
    // Canonical email for all public-facing contact forms and mailto links
    canonicalEmail: "asquareinnovationsinfo@gmail.com",
    // Legacy comma-separated list for backward compatibility (not used in new code)
    email: "asquareinnovationsinfo@gmail.com,hr@asquareinnovation.in",
    phone: "+91 63830 83336",
    whatsapp: "916383083336", // E.164 without "+"
    address: "",
    pincode: "",
    mapsUrl: "",
    workingHours: "9:00 AM – 6:00 PM (Mon–Sat)",
  },

  social: {
    linkedin: "https://www.linkedin.com/in/a-square-innovations-6b4b39410/",
    instagram: "https://www.instagram.com/asquare.innovations?utm_source=qr&igsh=b3A2MXlzcWh2Yzg=",
    x: "https://x.com/ASquareInnova",
    github: "",
  },

  founder: {
    name: "Vishwa M",
    title: "Founder & Director",
    bio:
      "A dedicated technologist and strategic planner driven by a commitment to excellence. Vishwa founded A Square Innovations to architect reliable corporate tech solutions while empowering the next generation of IT professionals.",
  },
};

export const buildWhatsAppLink = (text: string) => {
  if (!site.contact.whatsapp) return "";
  const msg = encodeURIComponent(text);
  return `https://wa.me/${site.contact.whatsapp}?text=${msg}`;
};