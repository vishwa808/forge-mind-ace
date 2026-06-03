/**
 * Central content/config for the site.
 * Empty fields are intentionally hidden in the UI until real values are supplied.
 */
export const site = {
  name: "A Square Innovations",
  legalName: "A Square Innovations Pvt Ltd",
  tagline: "Forge the Mind. Rule the Machine.",
  established: 2026,
  city: "Chennai, Tamil Nadu",
  country: "India",

  // Leave blank until provided. UI hides any field that is empty.
  contact: {
    email: "",
    phone: "+91 63830 83336",
    whatsapp: "916383083336", // E.164 without "+" e.g. "919999999999"
    address: "",
    pincode: "",
    mapsUrl: "",
    workingHours: "9:00 AM – 6:00 PM (Mon–Sat)",
  },

  social: {
    linkedin: "",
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
