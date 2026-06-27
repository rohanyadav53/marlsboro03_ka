// ─────────────────────────────────────────────────────────────────────────
// MASTER CATALOG — structure only (no display text).
// Display text lives in the i18n dictionary (`src/i18n/locales/catalog-en.ts`),
// keyed by the same slug/id, so one ProductTemplate renders every product and
// all copy is translatable. Spec *values* (numbers/units) are language-neutral
// and live here; spec *labels* are translated.
// ─────────────────────────────────────────────────────────────────────────

export type ProductCategory = "woven-bags" | "flexible-packaging" | "add-ons" | "security";

export type SpecRow = { id: string; value: string }; // label → locale, value here
export type TabBlock = { id: string }; // heading + body → locale by id

export type ProductTab =
  | { id: string; kind: "richtext"; blocks: TabBlock[] }
  | { id: string; kind: "spectable"; rows: SpecRow[] };

export type Product = {
  slug: string;
  category: ProductCategory;
  /** Image-manifest keys; images[0] is the main image. */
  images: string[];
  /** Highlight as a key selling point in the mega-menu (e.g. Zipper Closures). */
  featured?: boolean;
  /** i18n key ids → Features checklist. */
  features: string[];
  /** i18n key ids → Benefits checklist. */
  benefits: string[];
  tabs: ProductTab[];
  /** Related industries (slugs) this product serves. */
  industrySlugs?: string[];
};

// ---- Display-text shapes (the locale files implement these) ----
export type TabText =
  | { label: string; blocks: Record<string, { heading: string; body: string }> }
  | { label: string; rows: Record<string, string> };

export type ProductText = {
  name: string;
  tagline: string;
  introduction: string;
  features: Record<string, string>;
  benefits: Record<string, string>;
  tabs: Record<string, TabText>;
};

export type IndustryText = {
  name: string;
  tagline: string;
  introduction: string;
  challenges: Record<string, string>;
  features: Record<string, string>;
  benefits: Record<string, string>;
  tabs: Record<string, TabText>;
};

export type CatalogText = {
  products: Record<string, ProductText>;
  industries: Record<string, IndustryText>;
};

// ---- Industry entries (structure only — copy lives in i18n) ----
export type Industry = {
  slug: string;
  id: string;
  /** Image-manifest keys; images[0] is the main image. */
  images: string[];
  /** i18n key ids → Features checklist. */
  features: string[];
  /** i18n key ids → Benefits checklist. */
  benefits: string[];
  tabs: ProductTab[];
};

export const industries: Industry[] = [
  { slug: "food-agriculture", id: "food-agriculture", images: [], features: [], benefits: [], tabs: [] },
  { slug: "animal-pet-nutrition", id: "animal-pet", images: [], features: [], benefits: [], tabs: [] },
  { slug: "agriculture-crop-protection", id: "agri-crop", images: [], features: [], benefits: [], tabs: [] },
  { slug: "chemicals-industrial", id: "chemicals-industrial", images: [], features: [], benefits: [], tabs: [] },
  { slug: "home-care", id: "home-care", images: [], features: [], benefits: [], tabs: [] },
  { slug: "construction-building", id: "construction-building", images: [], features: [], benefits: [], tabs: [] },
  { slug: "mining-energy", id: "mining-energy", images: [], features: [], benefits: [], tabs: [] },
  { slug: "retail-packaging", id: "retail-packaging", images: [], features: [], benefits: [], tabs: [] },
];

export const industryBySlug = (slug: string) => industries.find((i) => i.slug === slug);

// Standard spec ids reused across woven products (labels translated in locale).
export const products: Product[] = [
  // ═══════════════════════════════════════════════════
  // WOVEN BAGS (PP / BOPP)
  // ═══════════════════════════════════════════════════
  {
    slug: "pp-woven-bags",
    category: "woven-bags",
    images: ["products/pp-woven-bags-01", "products/pp-woven-bags-02", "products/pp-woven-bags-03"],
    features: ["tensile", "lightweight", "customisable", "uvResistant", "breathable", "recyclable"],
    benefits: ["durable", "economical", "versatile"],
    tabs: [
      { id: "details", kind: "richtext", blocks: [{ id: "importance" }, { id: "process" }, { id: "material" }] },
      {
        id: "spec",
        kind: "spectable",
        rows: [
          { id: "material", value: "PP (Polypropylene)" },
          { id: "gsm", value: "50 – 200 GSM" },
          { id: "size", value: "As per requirement" },
          { id: "denier", value: "600 – 1200" },
          { id: "mesh", value: "8×8 – 12×12" },
          { id: "print", value: "Flexo / Roto · up to 8 colours" },
          { id: "load", value: "5 – 50 kg" },
          { id: "closure", value: "Heat-cut / Stitched" },
        ],
      },
      { id: "speciality", kind: "richtext", blocks: [{ id: "quality" }, { id: "capacity" }, { id: "chooseUs" }] },
    ],
    industrySlugs: ["food-agriculture", "agriculture-crop-protection", "chemicals-industrial"],
  },
  {
    slug: "coated-uncoated-fabrics",
    category: "woven-bags",
    images: [],
    features: ["f1", "f2", "f3", "f4"],
    benefits: ["b1", "b2", "b3"],
    tabs: [
      { id: "details", kind: "richtext", blocks: [{ id: "overview" }, { id: "process" }] },
      {
        id: "spec",
        kind: "spectable",
        rows: [
          { id: "material", value: "—" },
          { id: "gsm", value: "—" },
          { id: "width", value: "—" },
          { id: "coating", value: "—" },
        ],
      },
    ],
    industrySlugs: [],
  },
  {
    slug: "bopp-tube-bags",
    category: "woven-bags",
    images: ["products/bopp-tube-bags-01", "products/bopp-tube-bags-02", "products/bopp-tube-bags-03"],
    features: ["printHd", "moistureBarrier", "tensile", "glossMatte", "shelfImpact"],
    benefits: ["branding", "protection", "premium"],
    tabs: [
      { id: "details", kind: "richtext", blocks: [{ id: "overview" }, { id: "process" }, { id: "finish" }] },
      {
        id: "spec",
        kind: "spectable",
        rows: [
          { id: "material", value: "BOPP-laminated PP" },
          { id: "gsm", value: "80 – 160 GSM" },
          { id: "size", value: "As per requirement" },
          { id: "lamination", value: "Glossy / Matte / Soft-touch" },
          { id: "print", value: "Reverse-printed · up to 8 colours" },
          { id: "load", value: "5 – 50 kg" },
          { id: "closure", value: "Heat-cut / Stitched" },
        ],
      },
      { id: "speciality", kind: "richtext", blocks: [{ id: "quality" }, { id: "chooseUs" }] },
    ],
    industrySlugs: ["food-agriculture", "animal-pet", "retail-packaging"],
  },
  {
    slug: "bopp-ez-open-bags",
    category: "woven-bags",
    images: [],
    features: ["f1", "f2", "f3", "f4"],
    benefits: ["b1", "b2", "b3"],
    tabs: [
      { id: "details", kind: "richtext", blocks: [{ id: "overview" }, { id: "process" }] },
      {
        id: "spec",
        kind: "spectable",
        rows: [
          { id: "material", value: "—" },
          { id: "gsm", value: "—" },
          { id: "size", value: "—" },
          { id: "print", value: "—" },
        ],
      },
    ],
    industrySlugs: [],
  },
  {
    slug: "bopp-pinch-bottom-bags",
    category: "woven-bags",
    images: [],
    features: ["f1", "f2", "f3", "f4"],
    benefits: ["b1", "b2", "b3"],
    tabs: [
      { id: "details", kind: "richtext", blocks: [{ id: "overview" }, { id: "process" }] },
      {
        id: "spec",
        kind: "spectable",
        rows: [
          { id: "material", value: "—" },
          { id: "gsm", value: "—" },
          { id: "size", value: "—" },
          { id: "print", value: "—" },
          { id: "closure", value: "—" },
        ],
      },
    ],
    industrySlugs: [],
  },
  {
    slug: "plwpp-block-bottom-bags",
    category: "woven-bags",
    images: [],
    features: ["f1", "f2", "f3", "f4"],
    benefits: ["b1", "b2", "b3"],
    tabs: [
      { id: "details", kind: "richtext", blocks: [{ id: "overview" }, { id: "process" }] },
      {
        id: "spec",
        kind: "spectable",
        rows: [
          { id: "material", value: "—" },
          { id: "gsm", value: "—" },
          { id: "size", value: "—" },
          { id: "print", value: "—" },
          { id: "load", value: "—" },
        ],
      },
    ],
    industrySlugs: [],
  },
  {
    slug: "plwpp-carry-bags",
    category: "woven-bags",
    images: [],
    features: ["f1", "f2", "f3", "f4"],
    benefits: ["b1", "b2", "b3"],
    tabs: [
      { id: "details", kind: "richtext", blocks: [{ id: "overview" }, { id: "process" }] },
      {
        id: "spec",
        kind: "spectable",
        rows: [
          { id: "material", value: "—" },
          { id: "gsm", value: "—" },
          { id: "size", value: "—" },
          { id: "print", value: "—" },
          { id: "load", value: "—" },
        ],
      },
    ],
    industrySlugs: [],
  },

  // ═══════════════════════════════════════════════════
  // FLEXIBLE PACKAGING
  // ═══════════════════════════════════════════════════
  {
    slug: "multilayer-rolls",
    category: "flexible-packaging",
    images: [],
    features: ["f1", "f2", "f3", "f4"],
    benefits: ["b1", "b2", "b3"],
    tabs: [
      { id: "details", kind: "richtext", blocks: [{ id: "overview" }, { id: "process" }] },
      {
        id: "spec",
        kind: "spectable",
        rows: [
          { id: "structure", value: "—" },
          { id: "thickness", value: "—" },
          { id: "width", value: "—" },
          { id: "print", value: "—" },
        ],
      },
    ],
    industrySlugs: [],
  },
  {
    slug: "multilayer-pouches",
    category: "flexible-packaging",
    images: ["products/multilayer-pouches-01", "products/multilayer-pouches-02", "products/multilayer-pouches-03"],
    features: ["barrier", "hermetic", "printHd", "structures", "custom"],
    benefits: ["freshness", "branding", "convenience"],
    tabs: [
      { id: "details", kind: "richtext", blocks: [{ id: "overview" }, { id: "structure" }, { id: "applications" }] },
      {
        id: "spec",
        kind: "spectable",
        rows: [
          { id: "structure", value: "PET / MET-PET / PE · up to 4 layers" },
          { id: "thickness", value: "80 – 150 micron" },
          { id: "format", value: "Stand-up / 3-side / Centre-seal" },
          { id: "print", value: "Rotogravure · up to 9 colours" },
          { id: "feature", value: "Zipper / Spout / Tear-notch (optional)" },
          { id: "barrier", value: "High moisture & oxygen barrier" },
        ],
      },
      { id: "speciality", kind: "richtext", blocks: [{ id: "quality" }, { id: "chooseUs" }] },
    ],
    industrySlugs: ["food-agriculture", "home-care", "animal-pet"],
  },
  {
    slug: "liquid-packaging-pouches",
    category: "flexible-packaging",
    images: [],
    features: ["f1", "f2", "f3", "f4"],
    benefits: ["b1", "b2", "b3"],
    tabs: [
      { id: "details", kind: "richtext", blocks: [{ id: "overview" }, { id: "process" }] },
      {
        id: "spec",
        kind: "spectable",
        rows: [
          { id: "structure", value: "—" },
          { id: "thickness", value: "—" },
          { id: "format", value: "—" },
          { id: "print", value: "—" },
        ],
      },
    ],
    industrySlugs: [],
  },
  {
    slug: "spout-pouches",
    category: "flexible-packaging",
    images: [],
    features: ["f1", "f2", "f3", "f4"],
    benefits: ["b1", "b2", "b3"],
    tabs: [
      { id: "details", kind: "richtext", blocks: [{ id: "overview" }, { id: "process" }] },
      {
        id: "spec",
        kind: "spectable",
        rows: [
          { id: "structure", value: "—" },
          { id: "thickness", value: "—" },
          { id: "format", value: "—" },
          { id: "spout", value: "—" },
          { id: "print", value: "—" },
        ],
      },
    ],
    industrySlugs: [],
  },
  {
    slug: "side-seal-pouches",
    category: "flexible-packaging",
    images: [],
    features: ["f1", "f2", "f3", "f4"],
    benefits: ["b1", "b2", "b3"],
    tabs: [
      { id: "details", kind: "richtext", blocks: [{ id: "overview" }, { id: "process" }] },
      {
        id: "spec",
        kind: "spectable",
        rows: [
          { id: "structure", value: "—" },
          { id: "thickness", value: "—" },
          { id: "format", value: "—" },
          { id: "print", value: "—" },
        ],
      },
    ],
    industrySlugs: [],
  },
  {
    slug: "4-side-seal-pouches",
    category: "flexible-packaging",
    images: [],
    features: ["f1", "f2", "f3", "f4"],
    benefits: ["b1", "b2", "b3"],
    tabs: [
      { id: "details", kind: "richtext", blocks: [{ id: "overview" }, { id: "process" }] },
      {
        id: "spec",
        kind: "spectable",
        rows: [
          { id: "structure", value: "—" },
          { id: "thickness", value: "—" },
          { id: "format", value: "—" },
          { id: "print", value: "—" },
        ],
      },
    ],
    industrySlugs: [],
  },
  {
    slug: "d-cut-pouches",
    category: "flexible-packaging",
    images: [],
    features: ["f1", "f2", "f3", "f4"],
    benefits: ["b1", "b2", "b3"],
    tabs: [
      { id: "details", kind: "richtext", blocks: [{ id: "overview" }, { id: "process" }] },
      {
        id: "spec",
        kind: "spectable",
        rows: [
          { id: "structure", value: "—" },
          { id: "thickness", value: "—" },
          { id: "format", value: "—" },
          { id: "print", value: "—" },
        ],
      },
    ],
    industrySlugs: [],
  },
  {
    slug: "stand-up-pouches",
    category: "flexible-packaging",
    images: [],
    features: ["f1", "f2", "f3", "f4"],
    benefits: ["b1", "b2", "b3"],
    tabs: [
      { id: "details", kind: "richtext", blocks: [{ id: "overview" }, { id: "process" }] },
      {
        id: "spec",
        kind: "spectable",
        rows: [
          { id: "structure", value: "—" },
          { id: "thickness", value: "—" },
          { id: "format", value: "—" },
          { id: "print", value: "—" },
        ],
      },
    ],
    industrySlugs: [],
  },
  {
    slug: "zipper-pouches",
    category: "flexible-packaging",
    images: [],
    features: ["f1", "f2", "f3", "f4"],
    benefits: ["b1", "b2", "b3"],
    tabs: [
      { id: "details", kind: "richtext", blocks: [{ id: "overview" }, { id: "process" }] },
      {
        id: "spec",
        kind: "spectable",
        rows: [
          { id: "structure", value: "—" },
          { id: "thickness", value: "—" },
          { id: "format", value: "—" },
          { id: "zipper", value: "—" },
          { id: "print", value: "—" },
        ],
      },
    ],
    industrySlugs: [],
  },
  {
    slug: "up-to-4-layer",
    category: "flexible-packaging",
    images: [],
    features: ["f1", "f2", "f3", "f4"],
    benefits: ["b1", "b2", "b3"],
    tabs: [
      { id: "details", kind: "richtext", blocks: [{ id: "overview" }, { id: "process" }] },
      {
        id: "spec",
        kind: "spectable",
        rows: [
          { id: "structure", value: "—" },
          { id: "thickness", value: "—" },
          { id: "layers", value: "—" },
          { id: "print", value: "—" },
        ],
      },
    ],
    industrySlugs: [],
  },

  // ═══════════════════════════════════════════════════
  // ADD-ONS & CUSTOMISATIONS
  // ═══════════════════════════════════════════════════
  {
    slug: "perforation",
    category: "add-ons",
    images: [],
    features: ["f1", "f2", "f3", "f4"],
    benefits: ["b1", "b2", "b3"],
    tabs: [
      { id: "details", kind: "richtext", blocks: [{ id: "overview" }, { id: "options" }] },
      {
        id: "spec",
        kind: "spectable",
        rows: [
          { id: "type", value: "—" },
          { id: "application", value: "—" },
        ],
      },
    ],
    industrySlugs: [],
  },
  {
    slug: "liner",
    category: "add-ons",
    images: [],
    features: ["f1", "f2", "f3", "f4"],
    benefits: ["b1", "b2", "b3"],
    tabs: [
      { id: "details", kind: "richtext", blocks: [{ id: "overview" }, { id: "options" }] },
      {
        id: "spec",
        kind: "spectable",
        rows: [
          { id: "type", value: "—" },
          { id: "material", value: "—" },
          { id: "application", value: "—" },
        ],
      },
    ],
    industrySlugs: [],
  },
  {
    slug: "window-view",
    category: "add-ons",
    images: [],
    features: ["f1", "f2", "f3", "f4"],
    benefits: ["b1", "b2", "b3"],
    tabs: [
      { id: "details", kind: "richtext", blocks: [{ id: "overview" }, { id: "options" }] },
      {
        id: "spec",
        kind: "spectable",
        rows: [
          { id: "type", value: "—" },
          { id: "material", value: "—" },
          { id: "application", value: "—" },
        ],
      },
    ],
    industrySlugs: [],
  },
  {
    slug: "holography",
    category: "add-ons",
    images: [],
    features: ["f1", "f2", "f3", "f4"],
    benefits: ["b1", "b2", "b3"],
    tabs: [
      { id: "details", kind: "richtext", blocks: [{ id: "overview" }, { id: "options" }] },
      {
        id: "spec",
        kind: "spectable",
        rows: [
          { id: "type", value: "—" },
          { id: "application", value: "—" },
        ],
      },
    ],
    industrySlugs: [],
  },
  {
    slug: "gusset",
    category: "add-ons",
    images: [],
    features: ["f1", "f2", "f3", "f4"],
    benefits: ["b1", "b2", "b3"],
    tabs: [
      { id: "details", kind: "richtext", blocks: [{ id: "overview" }, { id: "options" }] },
      {
        id: "spec",
        kind: "spectable",
        rows: [
          { id: "type", value: "—" },
          { id: "size", value: "—" },
          { id: "application", value: "—" },
        ],
      },
    ],
    industrySlugs: [],
  },
  {
    slug: "pallet-packaging",
    category: "add-ons",
    images: [],
    features: ["f1", "f2", "f3", "f4"],
    benefits: ["b1", "b2", "b3"],
    tabs: [
      { id: "details", kind: "richtext", blocks: [{ id: "overview" }, { id: "options" }] },
      {
        id: "spec",
        kind: "spectable",
        rows: [
          { id: "type", value: "—" },
          { id: "material", value: "—" },
          { id: "application", value: "—" },
        ],
      },
    ],
    industrySlugs: [],
  },
  {
    slug: "backseam",
    category: "add-ons",
    images: [],
    features: ["f1", "f2", "f3", "f4"],
    benefits: ["b1", "b2", "b3"],
    tabs: [
      { id: "details", kind: "richtext", blocks: [{ id: "overview" }, { id: "options" }] },
      {
        id: "spec",
        kind: "spectable",
        rows: [
          { id: "type", value: "—" },
          { id: "application", value: "—" },
        ],
      },
    ],
    industrySlugs: [],
  },
  {
    slug: "zipper-closures",
    category: "add-ons",
    featured: true,
    images: ["products/zipper-closures-01", "products/zipper-closures-02"],
    features: ["reclose", "freshness", "tamper", "easyOpen"],
    benefits: ["consumerValue", "premium", "lessWaste"],
    tabs: [
      { id: "details", kind: "richtext", blocks: [{ id: "overview" }, { id: "options" }] },
      {
        id: "spec",
        kind: "spectable",
        rows: [
          { id: "type", value: "Press-to-close / Slider / Pocket-zipper" },
          { id: "material", value: "PP / PE" },
          { id: "application", value: "Woven bags & flexible pouches" },
          { id: "reusability", value: "Multi-cycle reclose" },
        ],
      },
    ],
    industrySlugs: ["food-agriculture", "retail-packaging"],
  },
  {
    slug: "d-cut-handles",
    category: "add-ons",
    featured: true,
    images: ["products/d-cut-handles-01", "products/d-cut-handles-02"],
    features: ["carry", "strength", "clean", "custom"],
    benefits: ["convenience", "retail", "branding"],
    tabs: [
      { id: "details", kind: "richtext", blocks: [{ id: "overview" }, { id: "options" }] },
      {
        id: "spec",
        kind: "spectable",
        rows: [
          { id: "type", value: "Die-cut / Patch handle" },
          { id: "material", value: "Woven PP (self-material)" },
          { id: "application", value: "Carry bags & retail packs" },
          { id: "load", value: "Up to 10 kg" },
        ],
      },
    ],
    industrySlugs: ["retail-packaging", "food-agriculture"],
  },

  // ═══════════════════════════════════════════════════
  // SECURITY FEATURES
  // ═══════════════════════════════════════════════════
  {
    slug: "holographic-film",
    category: "security",
    images: [],
    features: ["f1", "f2", "f3", "f4"],
    benefits: ["b1", "b2", "b3"],
    tabs: [
      { id: "details", kind: "richtext", blocks: [{ id: "overview" }, { id: "options" }] },
      {
        id: "spec",
        kind: "spectable",
        rows: [
          { id: "type", value: "—" },
          { id: "material", value: "—" },
          { id: "application", value: "—" },
        ],
      },
    ],
    industrySlugs: [],
  },
  {
    slug: "qr-codes",
    category: "security",
    images: [],
    features: ["f1", "f2", "f3", "f4"],
    benefits: ["b1", "b2", "b3"],
    tabs: [
      { id: "details", kind: "richtext", blocks: [{ id: "overview" }, { id: "options" }] },
      {
        id: "spec",
        kind: "spectable",
        rows: [
          { id: "type", value: "—" },
          { id: "application", value: "—" },
        ],
      },
    ],
    industrySlugs: [],
  },
  {
    slug: "barcodes",
    category: "security",
    images: [],
    features: ["f1", "f2", "f3", "f4"],
    benefits: ["b1", "b2", "b3"],
    tabs: [
      { id: "details", kind: "richtext", blocks: [{ id: "overview" }, { id: "options" }] },
      {
        id: "spec",
        kind: "spectable",
        rows: [
          { id: "type", value: "—" },
          { id: "format", value: "—" },
          { id: "application", value: "—" },
        ],
      },
    ],
    industrySlugs: [],
  },
  {
    slug: "product-authentication",
    category: "security",
    images: [],
    features: ["f1", "f2", "f3", "f4"],
    benefits: ["b1", "b2", "b3"],
    tabs: [
      { id: "details", kind: "richtext", blocks: [{ id: "overview" }, { id: "options" }] },
      {
        id: "spec",
        kind: "spectable",
        rows: [
          { id: "type", value: "—" },
          { id: "method", value: "—" },
          { id: "application", value: "—" },
        ],
      },
    ],
    industrySlugs: [],
  },
  {
    slug: "brand-protection",
    category: "security",
    images: [],
    features: ["f1", "f2", "f3", "f4"],
    benefits: ["b1", "b2", "b3"],
    tabs: [
      { id: "details", kind: "richtext", blocks: [{ id: "overview" }, { id: "options" }] },
      {
        id: "spec",
        kind: "spectable",
        rows: [
          { id: "type", value: "—" },
          { id: "method", value: "—" },
          { id: "application", value: "—" },
        ],
      },
    ],
    industrySlugs: [],
  },
];

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);

export const productsByCategory = (category: ProductCategory) =>
  products.filter((p) => p.category === category);
