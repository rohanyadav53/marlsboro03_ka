// Non-translatable constants. Verified against the company brochure
// (Company Profile, 12 pp.) — these stay identical in every language.

export const SITE = {
  brand: "MARLSBORO Group",
  legalEntity: "Marlsboro Industries LLP",
  flexibleEntity: "Velcon Flexible LLP",

  email: "info@marlsboro.com",
  careersEmail: "careers@marlsboro.com",
  phone: "+91 98878 11121",
  phoneHref: "tel:+919887811121",
  website: "www.marlsboro.com",
  websiteUrl: "https://www.marlsboro.com",
  linkedin: "https://www.linkedin.com/company/marlsboro",

  // Registered address (brochure back cover)
  addressLines: [
    "Marlsboro Industries LLP",
    "Rampura-Raithal Road, State Highway 19",
    "Vill. Jahota, Dist. Jaipur Rural",
    "Rajasthan 303701, India",
  ],
  // Google Maps embed — PLACEHOLDER (client to supply exact pin).
  mapEmbedUrl:
    "https://www.google.com/maps?q=Jahota,+Jaipur,+Rajasthan+303701&output=embed",

  brochurePath: "/brochure/Marlsboro-Company-Profile.pdf",
} as const;

// Headline stats — figures verified in the brochure.
//   12+   : polymer business since 2014 → 12+ years' experience (per client)
//   45M   : "capacity of 45 million bags per annum" (p.3)
//   55    : "LOOMS: 55" (List of Machineries, p.11)
//   30M   : "average of 30 million woven sacks per year" (p.4)
export const STATS = [
  { value: 12, display: "12", prefix: "", suffix: "+", key: "experience" },
  { value: 45, display: "45", prefix: "", suffix: "M", key: "capacity" },
  { value: 55, display: "55", prefix: "", suffix: "", key: "looms" },
  { value: 30, display: "30", prefix: "", suffix: "M", key: "production" },
] as const;

export type StatKey = (typeof STATS)[number]["key"];
