import type { CatalogText } from "../../data/catalog";

// English catalog copy — authored as the source of truth. Real, industry-accurate
// B2B content (other languages may translate a subset and fall back to English).
export const catalogEn: CatalogText = {
  products: {
    "pp-woven-bags": {
      name: "PP Woven Bags",
      tagline: "High-strength woven polypropylene sacks for bulk packaging",
      introduction:
        "PP woven bags are the workhorse of industrial and agricultural packaging — woven from high-tenacity polypropylene tapes into a fabric that is exceptionally strong yet light. Engineered to carry 5 to 50 kg of grains, fertilisers, chemicals, minerals and building materials, they protect the contents through filling, stacking, transport and storage while keeping cost per bag low.",
      features: {
        tensile: "High tensile & tear strength",
        lightweight: "Light in weight, easy to handle",
        customisable: "Fully customisable size & print",
        uvResistant: "UV-stabilised option for outdoor storage",
        breathable: "Breathable or laminated as required",
        recyclable: "Recyclable mono-material (PP)",
      },
      benefits: {
        durable: "Higher durability & reliability in transit",
        economical: "Cost-effective at scale",
        versatile: "Meets diverse load & content needs",
      },
      tabs: {
        details: {
          label: "Details",
          blocks: {
            importance: {
              heading: "Importance of Woven Packaging",
              body: "Woven packaging is to bulk goods what a foundation is to a building. A well-engineered woven bag holds its shape under load, resists punctures during rough handling, and shields the product from moisture and contamination — protecting both the goods and the brand that ships them.",
            },
            process: {
              heading: "Manufacturing Process",
              body: "Polypropylene granules are extruded into tapes, stretched for strength, then woven on circular looms into tubular fabric. The fabric is cut, optionally laminated and printed, and finally stitched or heat-cut and hemmed to the required bag specification.",
            },
            material: {
              heading: "Material Combination",
              body: "We select virgin and food-grade PP resins matched to the application, with masterbatch for colour and UV stabilisers where outdoor exposure is expected. Fabric weight, denier and mesh are tuned to the load the bag must carry.",
            },
          },
        },
        spec: {
          label: "Specification",
          rows: {
            material: "Material",
            gsm: "Fabric Weight",
            size: "Bag Size (W × L)",
            denier: "Denier",
            mesh: "Mesh",
            print: "Printing",
            load: "Loading Capacity",
            closure: "Closure",
          },
        },
        speciality: {
          label: "Speciality",
          blocks: {
            quality: {
              heading: "Our Speciality",
              body: "Consistent fabric weight and weave density, batch after batch — the difference between a bag that holds and one that fails at the seam. Every roll is checked for GSM, tensile strength and print registration before conversion.",
            },
            capacity: {
              heading: "Production Capacity",
              body: "With 55 looms and an annual capacity of 45 million bags, we serve high-volume programmes with dependable lead times and the flexibility to scale with your demand.",
            },
            chooseUs: {
              heading: "Why Choose Us",
              body: "In-house extrusion, weaving, lamination and printing under one roof means tighter quality control, faster turnaround, and a single accountable partner from tape to finished bag.",
            },
          },
        },
      },
    },

    "bopp-tube-bags": {
      name: "BOPP Tube Bags",
      tagline: "Laminated woven bags with photo-quality print and barrier protection",
      introduction:
        "BOPP tube bags pair the strength of woven PP with a reverse-printed BOPP film laminate, giving a seamless tubular bag with vivid, photographic-quality graphics and a moisture-resistant surface. They are the premium choice for retail-facing products — flour, rice, pet food, seeds and fertilisers — where shelf appeal and protection matter equally.",
      features: {
        printHd: "HD reverse-printed, photographic graphics",
        moistureBarrier: "Moisture-resistant laminated surface",
        tensile: "High tensile strength from woven core",
        glossMatte: "Gloss, matte or soft-touch finish",
        shelfImpact: "Strong shelf and brand impact",
      },
      benefits: {
        branding: "Premium branding that sells off the shelf",
        protection: "Protects contents from moisture & wear",
        premium: "Elevates perceived product value",
      },
      tabs: {
        details: {
          label: "Details",
          blocks: {
            overview: {
              heading: "Overview",
              body: "A BOPP tube bag is a seamless woven tube laminated with a printed BOPP film. The tubular construction removes side seams as failure points, while the laminate carries up to 8-colour artwork with the clarity of a printed carton.",
            },
            process: {
              heading: "Manufacturing Process",
              body: "Woven PP fabric is laminated with reverse-printed BOPP film so the ink sits protected between layers. The laminated tube is then cut and finished — bottom-stitched or heat-sealed — to the required size.",
            },
            finish: {
              heading: "Finish Options",
              body: "Choose a high-gloss finish for vibrancy, a matte finish for a premium understated look, or a soft-touch coating for tactile shelf appeal. Spot effects and metallised films are available for differentiation.",
            },
          },
        },
        spec: {
          label: "Specification",
          rows: {
            material: "Material",
            gsm: "Fabric Weight",
            size: "Bag Size (W × L)",
            lamination: "Lamination",
            print: "Printing",
            load: "Loading Capacity",
            closure: "Closure",
          },
        },
        speciality: {
          label: "Speciality",
          blocks: {
            quality: {
              heading: "Print & Lamination Quality",
              body: "Tight print registration and bubble-free lamination are where BOPP bags are won or lost. Our in-house cylinder design and controlled lamination lines deliver crisp, consistent graphics across long runs.",
            },
            chooseUs: {
              heading: "Why Choose Us",
              body: "From artwork and cylinder making to weaving, lamination and finishing, every step is handled in-house — so colour, quality and timelines stay under our control and yours.",
            },
          },
        },
      },
    },

    "multilayer-pouches": {
      name: "Multilayer Pouches",
      tagline: "Barrier laminate pouches for food, FMCG and industrial fills",
      introduction:
        "Multilayer pouches laminate two to four films into a single flexible structure, each layer adding a property — printability, stiffness, sealability or barrier. The result is a lightweight, high-barrier pack that keeps food fresh, resists punctures, and showcases your brand with rotogravure-quality print, available as stand-up, three-side-seal and centre-seal formats.",
      features: {
        barrier: "High moisture & oxygen barrier",
        hermetic: "Reliable hermetic sealing",
        printHd: "Rotogravure HD print, up to 9 colours",
        structures: "2–4 layer structures to suit the fill",
        custom: "Zippers, spouts & tear-notches available",
      },
      benefits: {
        freshness: "Extends shelf life & freshness",
        branding: "Premium, full-surface branding",
        convenience: "Lightweight & consumer-friendly",
      },
      tabs: {
        details: {
          label: "Details",
          blocks: {
            overview: {
              heading: "Overview",
              body: "By combining films such as PET, metallised PET and PE, a multilayer pouch delivers barrier and strength that no single film can. It protects sensitive contents while weighing a fraction of rigid packaging.",
            },
            structure: {
              heading: "Laminate Structure",
              body: "Structures are engineered to the product: a printable outer layer, an optional barrier middle layer for oxygen-sensitive goods, and a sealant inner layer for a strong, contamination-free seal.",
            },
            applications: {
              heading: "Applications",
              body: "Ideal for spices, snacks, coffee, dairy powders, detergents, agrochemicals and pet treats — anywhere freshness, barrier and branding need to travel together.",
            },
          },
        },
        spec: {
          label: "Specification",
          rows: {
            structure: "Laminate Structure",
            thickness: "Thickness",
            format: "Pouch Format",
            print: "Printing",
            feature: "Add-on Features",
            barrier: "Barrier",
          },
        },
        speciality: {
          label: "Speciality",
          blocks: {
            quality: {
              heading: "Barrier & Seal Integrity",
              body: "A pouch is only as good as its weakest seal. Controlled solventless lamination and inspected sealing ensure barrier performance and leak-free packs across every run.",
            },
            chooseUs: {
              heading: "Why Choose Us",
              body: "Our Velcon Flexible division brings rotogravure printing, solventless lamination and pouch conversion together — giving you one partner for the whole flexible-packaging journey.",
            },
          },
        },
      },
    },

    "zipper-closures": {
      name: "Zipper Closures",
      tagline: "Reclosable zippers for fresh, premium, consumer-friendly packs",
      introduction:
        "A zipper closure turns a single-use pack into a reusable one — letting consumers open, pour and reseal while keeping the contents fresh. A small add-on with an outsized impact on perceived value, it is increasingly expected on food, pet-food and retail packaging.",
      features: {
        reclose: "Airtight, multi-cycle reclose",
        freshness: "Keeps contents fresh after opening",
        tamper: "Tamper-evident options",
        easyOpen: "Easy-open, consumer-friendly action",
      },
      benefits: {
        consumerValue: "Adds clear value for the end consumer",
        premium: "Lifts the pack into a premium tier",
        lessWaste: "Less product waste, fewer secondary containers",
      },
      tabs: {
        details: {
          label: "Details",
          blocks: {
            overview: {
              heading: "Overview",
              body: "Zipper closures are applied to woven bags and flexible pouches as a reclosable opening. From press-to-close profiles to slider zippers, they balance a secure seal with effortless everyday use.",
            },
            options: {
              heading: "Options",
              body: "Choose press-to-close for economy, a slider for premium ease of use, or a pocket-zipper for a clean front-of-pack look. All integrate with our woven and flexible formats.",
            },
          },
        },
        spec: {
          label: "Specification",
          rows: {
            type: "Zipper Type",
            material: "Material",
            application: "Application",
            reusability: "Reusability",
          },
        },
      },
    },

    "d-cut-handles": {
      name: "D-Cut Handles",
      tagline: "Built-in carry handles for convenient, retail-ready woven bags",
      introduction:
        "A D-cut handle is punched directly into the bag's own woven material, giving shoppers a comfortable, integrated grip without a separate component. It turns a plain sack into a carry-friendly retail pack — popular for flour, rice, pet food and promotional bags.",
      features: {
        carry: "Comfortable, integrated carry grip",
        strength: "Reinforced to resist tearing",
        clean: "Clean built-in look, no add-on parts",
        custom: "Custom handle shape & position",
      },
      benefits: {
        convenience: "Effortless carrying for the end user",
        retail: "Retail-ready, shelf-friendly format",
        branding: "Keeps the full print surface for branding",
      },
      tabs: {
        details: {
          label: "Details",
          blocks: {
            overview: {
              heading: "Overview",
              body: "D-cut handles are die-cut into the bag wall, usually with a reinforcing patch for strength — a sturdy, ergonomic opening that carries the pack without compromising the woven structure.",
            },
            options: {
              heading: "Options",
              body: "Choose a simple die-cut for economy or a patch-reinforced handle for heavier loads. Handle size and placement are tailored to the pack and the weight it carries.",
            },
          },
        },
        spec: {
          label: "Specification",
          rows: {
            type: "Handle Type",
            material: "Material",
            application: "Application",
            load: "Load Support",
          },
        },
      },
    },

    // ═══════════════════════════════════════════════════════════════════
    // WOVEN BAGS — new pages (placeholder copy, ready for data entry)
    // ═══════════════════════════════════════════════════════════════════
    "coated-uncoated-fabrics": {
      name: "Coated / Uncoated Fabrics",
      tagline: "[Tagline — to be entered]",
      introduction: "[Introduction paragraph — to be entered]",
      features: { f1: "[Feature 1]", f2: "[Feature 2]", f3: "[Feature 3]", f4: "[Feature 4]" },
      benefits: { b1: "[Benefit 1]", b2: "[Benefit 2]", b3: "[Benefit 3]" },
      tabs: {
        details: {
          label: "Details",
          blocks: {
            overview: { heading: "Overview", body: "[Details body — to be entered]" },
            process: { heading: "Manufacturing Process", body: "[Process body — to be entered]" },
          },
        },
        spec: {
          label: "Specification",
          rows: { material: "Material", gsm: "Fabric Weight", width: "Roll Width", coating: "Coating" },
        },
      },
    },

    "bopp-ez-open-bags": {
      name: "BOPP EZ-Open Bags",
      tagline: "[Tagline — to be entered]",
      introduction: "[Introduction paragraph — to be entered]",
      features: { f1: "[Feature 1]", f2: "[Feature 2]", f3: "[Feature 3]", f4: "[Feature 4]" },
      benefits: { b1: "[Benefit 1]", b2: "[Benefit 2]", b3: "[Benefit 3]" },
      tabs: {
        details: {
          label: "Details",
          blocks: {
            overview: { heading: "Overview", body: "[Details body — to be entered]" },
            process: { heading: "Manufacturing Process", body: "[Process body — to be entered]" },
          },
        },
        spec: {
          label: "Specification",
          rows: { material: "Material", gsm: "Fabric Weight", size: "Bag Size (W × L)", print: "Printing" },
        },
      },
    },

    "bopp-pinch-bottom-bags": {
      name: "BOPP Pinch Bottom Bags",
      tagline: "[Tagline — to be entered]",
      introduction: "[Introduction paragraph — to be entered]",
      features: { f1: "[Feature 1]", f2: "[Feature 2]", f3: "[Feature 3]", f4: "[Feature 4]" },
      benefits: { b1: "[Benefit 1]", b2: "[Benefit 2]", b3: "[Benefit 3]" },
      tabs: {
        details: {
          label: "Details",
          blocks: {
            overview: { heading: "Overview", body: "[Details body — to be entered]" },
            process: { heading: "Manufacturing Process", body: "[Process body — to be entered]" },
          },
        },
        spec: {
          label: "Specification",
          rows: { material: "Material", gsm: "Fabric Weight", size: "Bag Size (W × L)", print: "Printing", closure: "Closure" },
        },
      },
    },

    "plwpp-block-bottom-bags": {
      name: "PLWPP Block Bottom Bags",
      tagline: "[Tagline — to be entered]",
      introduction: "[Introduction paragraph — to be entered]",
      features: { f1: "[Feature 1]", f2: "[Feature 2]", f3: "[Feature 3]", f4: "[Feature 4]" },
      benefits: { b1: "[Benefit 1]", b2: "[Benefit 2]", b3: "[Benefit 3]" },
      tabs: {
        details: {
          label: "Details",
          blocks: {
            overview: { heading: "Overview", body: "[Details body — to be entered]" },
            process: { heading: "Manufacturing Process", body: "[Process body — to be entered]" },
          },
        },
        spec: {
          label: "Specification",
          rows: { material: "Material", gsm: "Fabric Weight", size: "Bag Size (W × L)", print: "Printing", load: "Loading Capacity" },
        },
      },
    },

    "plwpp-carry-bags": {
      name: "PLWPP Carry Bags",
      tagline: "[Tagline — to be entered]",
      introduction: "[Introduction paragraph — to be entered]",
      features: { f1: "[Feature 1]", f2: "[Feature 2]", f3: "[Feature 3]", f4: "[Feature 4]" },
      benefits: { b1: "[Benefit 1]", b2: "[Benefit 2]", b3: "[Benefit 3]" },
      tabs: {
        details: {
          label: "Details",
          blocks: {
            overview: { heading: "Overview", body: "[Details body — to be entered]" },
            process: { heading: "Manufacturing Process", body: "[Process body — to be entered]" },
          },
        },
        spec: {
          label: "Specification",
          rows: { material: "Material", gsm: "Fabric Weight", size: "Bag Size (W × L)", print: "Printing", load: "Loading Capacity" },
        },
      },
    },

    // ═══════════════════════════════════════════════════════════════════
    // FLEXIBLE PACKAGING — new pages
    // ═══════════════════════════════════════════════════════════════════
    "multilayer-rolls": {
      name: "Multilayer Rolls",
      tagline: "[Tagline — to be entered]",
      introduction: "[Introduction paragraph — to be entered]",
      features: { f1: "[Feature 1]", f2: "[Feature 2]", f3: "[Feature 3]", f4: "[Feature 4]" },
      benefits: { b1: "[Benefit 1]", b2: "[Benefit 2]", b3: "[Benefit 3]" },
      tabs: {
        details: {
          label: "Details",
          blocks: {
            overview: { heading: "Overview", body: "[Details body — to be entered]" },
            process: { heading: "Manufacturing Process", body: "[Process body — to be entered]" },
          },
        },
        spec: {
          label: "Specification",
          rows: { structure: "Laminate Structure", thickness: "Thickness", width: "Roll Width", print: "Printing" },
        },
      },
    },

    "liquid-packaging-pouches": {
      name: "Liquid Packaging Pouches",
      tagline: "[Tagline — to be entered]",
      introduction: "[Introduction paragraph — to be entered]",
      features: { f1: "[Feature 1]", f2: "[Feature 2]", f3: "[Feature 3]", f4: "[Feature 4]" },
      benefits: { b1: "[Benefit 1]", b2: "[Benefit 2]", b3: "[Benefit 3]" },
      tabs: {
        details: {
          label: "Details",
          blocks: {
            overview: { heading: "Overview", body: "[Details body — to be entered]" },
            process: { heading: "Manufacturing Process", body: "[Process body — to be entered]" },
          },
        },
        spec: {
          label: "Specification",
          rows: { structure: "Laminate Structure", thickness: "Thickness", format: "Pouch Format", print: "Printing" },
        },
      },
    },

    "spout-pouches": {
      name: "Spout Pouches",
      tagline: "[Tagline — to be entered]",
      introduction: "[Introduction paragraph — to be entered]",
      features: { f1: "[Feature 1]", f2: "[Feature 2]", f3: "[Feature 3]", f4: "[Feature 4]" },
      benefits: { b1: "[Benefit 1]", b2: "[Benefit 2]", b3: "[Benefit 3]" },
      tabs: {
        details: {
          label: "Details",
          blocks: {
            overview: { heading: "Overview", body: "[Details body — to be entered]" },
            process: { heading: "Manufacturing Process", body: "[Process body — to be entered]" },
          },
        },
        spec: {
          label: "Specification",
          rows: { structure: "Laminate Structure", thickness: "Thickness", format: "Pouch Format", spout: "Spout Type", print: "Printing" },
        },
      },
    },

    "side-seal-pouches": {
      name: "Side-Seal Pouches",
      tagline: "[Tagline — to be entered]",
      introduction: "[Introduction paragraph — to be entered]",
      features: { f1: "[Feature 1]", f2: "[Feature 2]", f3: "[Feature 3]", f4: "[Feature 4]" },
      benefits: { b1: "[Benefit 1]", b2: "[Benefit 2]", b3: "[Benefit 3]" },
      tabs: {
        details: {
          label: "Details",
          blocks: {
            overview: { heading: "Overview", body: "[Details body — to be entered]" },
            process: { heading: "Manufacturing Process", body: "[Process body — to be entered]" },
          },
        },
        spec: {
          label: "Specification",
          rows: { structure: "Laminate Structure", thickness: "Thickness", format: "Pouch Format", print: "Printing" },
        },
      },
    },

    "4-side-seal-pouches": {
      name: "4-Side-Seal Pouches",
      tagline: "[Tagline — to be entered]",
      introduction: "[Introduction paragraph — to be entered]",
      features: { f1: "[Feature 1]", f2: "[Feature 2]", f3: "[Feature 3]", f4: "[Feature 4]" },
      benefits: { b1: "[Benefit 1]", b2: "[Benefit 2]", b3: "[Benefit 3]" },
      tabs: {
        details: {
          label: "Details",
          blocks: {
            overview: { heading: "Overview", body: "[Details body — to be entered]" },
            process: { heading: "Manufacturing Process", body: "[Process body — to be entered]" },
          },
        },
        spec: {
          label: "Specification",
          rows: { structure: "Laminate Structure", thickness: "Thickness", format: "Pouch Format", print: "Printing" },
        },
      },
    },

    "d-cut-pouches": {
      name: "D-Cut Pouches",
      tagline: "[Tagline — to be entered]",
      introduction: "[Introduction paragraph — to be entered]",
      features: { f1: "[Feature 1]", f2: "[Feature 2]", f3: "[Feature 3]", f4: "[Feature 4]" },
      benefits: { b1: "[Benefit 1]", b2: "[Benefit 2]", b3: "[Benefit 3]" },
      tabs: {
        details: {
          label: "Details",
          blocks: {
            overview: { heading: "Overview", body: "[Details body — to be entered]" },
            process: { heading: "Manufacturing Process", body: "[Process body — to be entered]" },
          },
        },
        spec: {
          label: "Specification",
          rows: { structure: "Laminate Structure", thickness: "Thickness", format: "Pouch Format", print: "Printing" },
        },
      },
    },

    "stand-up-pouches": {
      name: "Stand-Up Pouches",
      tagline: "[Tagline — to be entered]",
      introduction: "[Introduction paragraph — to be entered]",
      features: { f1: "[Feature 1]", f2: "[Feature 2]", f3: "[Feature 3]", f4: "[Feature 4]" },
      benefits: { b1: "[Benefit 1]", b2: "[Benefit 2]", b3: "[Benefit 3]" },
      tabs: {
        details: {
          label: "Details",
          blocks: {
            overview: { heading: "Overview", body: "[Details body — to be entered]" },
            process: { heading: "Manufacturing Process", body: "[Process body — to be entered]" },
          },
        },
        spec: {
          label: "Specification",
          rows: { structure: "Laminate Structure", thickness: "Thickness", format: "Pouch Format", print: "Printing" },
        },
      },
    },

    "zipper-pouches": {
      name: "Zipper Pouches",
      tagline: "[Tagline — to be entered]",
      introduction: "[Introduction paragraph — to be entered]",
      features: { f1: "[Feature 1]", f2: "[Feature 2]", f3: "[Feature 3]", f4: "[Feature 4]" },
      benefits: { b1: "[Benefit 1]", b2: "[Benefit 2]", b3: "[Benefit 3]" },
      tabs: {
        details: {
          label: "Details",
          blocks: {
            overview: { heading: "Overview", body: "[Details body — to be entered]" },
            process: { heading: "Manufacturing Process", body: "[Process body — to be entered]" },
          },
        },
        spec: {
          label: "Specification",
          rows: { structure: "Laminate Structure", thickness: "Thickness", format: "Pouch Format", zipper: "Zipper Type", print: "Printing" },
        },
      },
    },

    "up-to-4-layer": {
      name: "Up to 4-Layer",
      tagline: "[Tagline — to be entered]",
      introduction: "[Introduction paragraph — to be entered]",
      features: { f1: "[Feature 1]", f2: "[Feature 2]", f3: "[Feature 3]", f4: "[Feature 4]" },
      benefits: { b1: "[Benefit 1]", b2: "[Benefit 2]", b3: "[Benefit 3]" },
      tabs: {
        details: {
          label: "Details",
          blocks: {
            overview: { heading: "Overview", body: "[Details body — to be entered]" },
            process: { heading: "Manufacturing Process", body: "[Process body — to be entered]" },
          },
        },
        spec: {
          label: "Specification",
          rows: { structure: "Laminate Structure", thickness: "Thickness", layers: "Number of Layers", print: "Printing" },
        },
      },
    },

    // ═══════════════════════════════════════════════════════════════════
    // ADD-ONS & CUSTOMISATIONS — new pages
    // ═══════════════════════════════════════════════════════════════════
    "perforation": {
      name: "Perforation",
      tagline: "[Tagline — to be entered]",
      introduction: "[Introduction paragraph — to be entered]",
      features: { f1: "[Feature 1]", f2: "[Feature 2]", f3: "[Feature 3]", f4: "[Feature 4]" },
      benefits: { b1: "[Benefit 1]", b2: "[Benefit 2]", b3: "[Benefit 3]" },
      tabs: {
        details: {
          label: "Details",
          blocks: {
            overview: { heading: "Overview", body: "[Details body — to be entered]" },
            options: { heading: "Options", body: "[Options body — to be entered]" },
          },
        },
        spec: {
          label: "Specification",
          rows: { type: "Perforation Type", application: "Application" },
        },
      },
    },

    "liner": {
      name: "Liner",
      tagline: "[Tagline — to be entered]",
      introduction: "[Introduction paragraph — to be entered]",
      features: { f1: "[Feature 1]", f2: "[Feature 2]", f3: "[Feature 3]", f4: "[Feature 4]" },
      benefits: { b1: "[Benefit 1]", b2: "[Benefit 2]", b3: "[Benefit 3]" },
      tabs: {
        details: {
          label: "Details",
          blocks: {
            overview: { heading: "Overview", body: "[Details body — to be entered]" },
            options: { heading: "Options", body: "[Options body — to be entered]" },
          },
        },
        spec: {
          label: "Specification",
          rows: { type: "Liner Type", material: "Material", application: "Application" },
        },
      },
    },

    "window-view": {
      name: "Window View",
      tagline: "[Tagline — to be entered]",
      introduction: "[Introduction paragraph — to be entered]",
      features: { f1: "[Feature 1]", f2: "[Feature 2]", f3: "[Feature 3]", f4: "[Feature 4]" },
      benefits: { b1: "[Benefit 1]", b2: "[Benefit 2]", b3: "[Benefit 3]" },
      tabs: {
        details: {
          label: "Details",
          blocks: {
            overview: { heading: "Overview", body: "[Details body — to be entered]" },
            options: { heading: "Options", body: "[Options body — to be entered]" },
          },
        },
        spec: {
          label: "Specification",
          rows: { type: "Window Type", material: "Material", application: "Application" },
        },
      },
    },

    "holography": {
      name: "Holography",
      tagline: "[Tagline — to be entered]",
      introduction: "[Introduction paragraph — to be entered]",
      features: { f1: "[Feature 1]", f2: "[Feature 2]", f3: "[Feature 3]", f4: "[Feature 4]" },
      benefits: { b1: "[Benefit 1]", b2: "[Benefit 2]", b3: "[Benefit 3]" },
      tabs: {
        details: {
          label: "Details",
          blocks: {
            overview: { heading: "Overview", body: "[Details body — to be entered]" },
            options: { heading: "Options", body: "[Options body — to be entered]" },
          },
        },
        spec: {
          label: "Specification",
          rows: { type: "Holography Type", application: "Application" },
        },
      },
    },

    "gusset": {
      name: "Gusset",
      tagline: "[Tagline — to be entered]",
      introduction: "[Introduction paragraph — to be entered]",
      features: { f1: "[Feature 1]", f2: "[Feature 2]", f3: "[Feature 3]", f4: "[Feature 4]" },
      benefits: { b1: "[Benefit 1]", b2: "[Benefit 2]", b3: "[Benefit 3]" },
      tabs: {
        details: {
          label: "Details",
          blocks: {
            overview: { heading: "Overview", body: "[Details body — to be entered]" },
            options: { heading: "Options", body: "[Options body — to be entered]" },
          },
        },
        spec: {
          label: "Specification",
          rows: { type: "Gusset Type", size: "Gusset Size", application: "Application" },
        },
      },
    },

    "pallet-packaging": {
      name: "Pallet Packaging",
      tagline: "[Tagline — to be entered]",
      introduction: "[Introduction paragraph — to be entered]",
      features: { f1: "[Feature 1]", f2: "[Feature 2]", f3: "[Feature 3]", f4: "[Feature 4]" },
      benefits: { b1: "[Benefit 1]", b2: "[Benefit 2]", b3: "[Benefit 3]" },
      tabs: {
        details: {
          label: "Details",
          blocks: {
            overview: { heading: "Overview", body: "[Details body — to be entered]" },
            options: { heading: "Options", body: "[Options body — to be entered]" },
          },
        },
        spec: {
          label: "Specification",
          rows: { type: "Packaging Type", material: "Material", application: "Application" },
        },
      },
    },

    "backseam": {
      name: "Backseam",
      tagline: "[Tagline — to be entered]",
      introduction: "[Introduction paragraph — to be entered]",
      features: { f1: "[Feature 1]", f2: "[Feature 2]", f3: "[Feature 3]", f4: "[Feature 4]" },
      benefits: { b1: "[Benefit 1]", b2: "[Benefit 2]", b3: "[Benefit 3]" },
      tabs: {
        details: {
          label: "Details",
          blocks: {
            overview: { heading: "Overview", body: "[Details body — to be entered]" },
            options: { heading: "Options", body: "[Options body — to be entered]" },
          },
        },
        spec: {
          label: "Specification",
          rows: { type: "Seam Type", application: "Application" },
        },
      },
    },

    // ═══════════════════════════════════════════════════════════════════
    // SECURITY FEATURES — new pages
    // ═══════════════════════════════════════════════════════════════════
    "holographic-film": {
      name: "Holographic Film",
      tagline: "[Tagline — to be entered]",
      introduction: "[Introduction paragraph — to be entered]",
      features: { f1: "[Feature 1]", f2: "[Feature 2]", f3: "[Feature 3]", f4: "[Feature 4]" },
      benefits: { b1: "[Benefit 1]", b2: "[Benefit 2]", b3: "[Benefit 3]" },
      tabs: {
        details: {
          label: "Details",
          blocks: {
            overview: { heading: "Overview", body: "[Details body — to be entered]" },
            options: { heading: "Options", body: "[Options body — to be entered]" },
          },
        },
        spec: {
          label: "Specification",
          rows: { type: "Film Type", material: "Material", application: "Application" },
        },
      },
    },

    "qr-codes": {
      name: "QR Codes",
      tagline: "[Tagline — to be entered]",
      introduction: "[Introduction paragraph — to be entered]",
      features: { f1: "[Feature 1]", f2: "[Feature 2]", f3: "[Feature 3]", f4: "[Feature 4]" },
      benefits: { b1: "[Benefit 1]", b2: "[Benefit 2]", b3: "[Benefit 3]" },
      tabs: {
        details: {
          label: "Details",
          blocks: {
            overview: { heading: "Overview", body: "[Details body — to be entered]" },
            options: { heading: "Options", body: "[Options body — to be entered]" },
          },
        },
        spec: {
          label: "Specification",
          rows: { type: "QR Code Type", application: "Application" },
        },
      },
    },

    "barcodes": {
      name: "Barcodes",
      tagline: "[Tagline — to be entered]",
      introduction: "[Introduction paragraph — to be entered]",
      features: { f1: "[Feature 1]", f2: "[Feature 2]", f3: "[Feature 3]", f4: "[Feature 4]" },
      benefits: { b1: "[Benefit 1]", b2: "[Benefit 2]", b3: "[Benefit 3]" },
      tabs: {
        details: {
          label: "Details",
          blocks: {
            overview: { heading: "Overview", body: "[Details body — to be entered]" },
            options: { heading: "Options", body: "[Options body — to be entered]" },
          },
        },
        spec: {
          label: "Specification",
          rows: { type: "Barcode Type", format: "Format", application: "Application" },
        },
      },
    },

    "product-authentication": {
      name: "Product Authentication",
      tagline: "[Tagline — to be entered]",
      introduction: "[Introduction paragraph — to be entered]",
      features: { f1: "[Feature 1]", f2: "[Feature 2]", f3: "[Feature 3]", f4: "[Feature 4]" },
      benefits: { b1: "[Benefit 1]", b2: "[Benefit 2]", b3: "[Benefit 3]" },
      tabs: {
        details: {
          label: "Details",
          blocks: {
            overview: { heading: "Overview", body: "[Details body — to be entered]" },
            options: { heading: "Options", body: "[Options body — to be entered]" },
          },
        },
        spec: {
          label: "Specification",
          rows: { type: "Authentication Type", method: "Method", application: "Application" },
        },
      },
    },

    "brand-protection": {
      name: "Brand Protection",
      tagline: "[Tagline — to be entered]",
      introduction: "[Introduction paragraph — to be entered]",
      features: { f1: "[Feature 1]", f2: "[Feature 2]", f3: "[Feature 3]", f4: "[Feature 4]" },
      benefits: { b1: "[Benefit 1]", b2: "[Benefit 2]", b3: "[Benefit 3]" },
      tabs: {
        details: {
          label: "Details",
          blocks: {
            overview: { heading: "Overview", body: "[Details body — to be entered]" },
            options: { heading: "Options", body: "[Options body — to be entered]" },
          },
        },
        spec: {
          label: "Specification",
          rows: { type: "Protection Type", method: "Method", application: "Application" },
        },
      },
    },
  },

  industries: {
    "food-agriculture": {
      name: "Food & Agricultural Commodities",
      tagline: "Hygienic, strong packaging for staple foods and farm produce.",
      introduction:
        "Food-grade, pest-resistant woven bags for rice, flour, sugar, pulses, and other staples — engineered for hygiene, strength, and clean branding.",
      challenges: {},
      features: {},
      benefits: {},
      tabs: {},
    },
    "animal-pet": {
      name: "Animal & Pet Nutrition",
      tagline: "Odour-neutral, retail-ready packs for feed and nutrition.",
      introduction:
        "Compliant, odour-neutral packaging for animal feed, aqua feed, and pet nutrition, with high-definition print for shelf appeal.",
      challenges: {},
      features: {},
      benefits: {},
      tabs: {},
    },
    "agri-crop": {
      name: "Agriculture & Crop Protection",
      tagline: "UV-stable, chemical-resistant bags for inputs.",
      introduction:
        "Durable, UV-stabilised bags for fertilisers, seeds, and crop-protection products that hold up in field and storage conditions.",
      challenges: {},
      features: {},
      benefits: {},
      tabs: {},
    },
    "chemicals-industrial": {
      name: "Chemicals & Industrial Products",
      tagline: "Safe containment for powders and granules.",
      introduction:
        "Moisture-proof, robust packaging engineered for the safe transport of powders, granules, and industrial chemicals.",
      challenges: {},
      features: {},
      benefits: {},
      tabs: {},
    },
    "home-care": {
      name: "Home Care Products",
      tagline: "Vivid, high-barrier packs for household goods.",
      introduction:
        "Brand-forward, high-barrier packaging for detergents and household products, with vibrant multi-colour printing.",
      challenges: {},
      features: {},
      benefits: {},
      tabs: {},
    },
    "construction-building": {
      name: "Construction & Building Materials",
      tagline: "Heavy-duty bags built for rough handling.",
      introduction:
        "Tough woven sacks for cement, tile adhesives, wall finishes, and aggregates — engineered for load and rough handling.",
      challenges: {},
      features: {},
      benefits: {},
      tabs: {},
    },
    "mining-energy": {
      name: "Mining & Energy",
      tagline: "Industrial-strength bulk packaging.",
      introduction:
        "Puncture- and tear-resistant bulk packaging for minerals, ores, and energy by-products.",
      challenges: {},
      features: {},
      benefits: {},
      tabs: {},
    },
    "retail-packaging": {
      name: "Retail & Packaging Solutions",
      tagline: "Premium woven carry bags and retail packs.",
      introduction:
        "Custom-printed woven carry bags and promotional packaging with premium finishes for brand differentiation at the point of sale.",
      challenges: {},
      features: {},
      benefits: {},
      tabs: {},
    },
  },
};
