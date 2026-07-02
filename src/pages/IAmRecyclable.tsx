import type { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import {
  Recycle,
  Leaf,
  Factory,
  Zap,
  Repeat,
  Truck,
  Droplets,
  Flame,
  Sparkles,
  ArrowRight,
  Package,
  Layers,
  ShoppingBag,
} from "lucide-react";

import { useT } from "../i18n/I18nContext";
import { Seo } from "../components/Seo";
import { Section } from "../components/ui";
import { FadeIn } from "../components/Motion";
import { useLeadPopup } from "../components/LeadPopup";
import { PATHS } from "../i18n/navigation";

/* ─────────────────────────────────────────────────────────────
 * "I AM RECYCLABLE" — eco / circular-economy page.
 * Green-themed (emerald/green) override of the usual red accents.
 * Page copy is authored inline in English; the nav label is i18n
 * (t.nav.recyclable) so it still translates + falls back per locale.
 * ───────────────────────────────────────────────────────────── */

type EcoFact = { icon: LucideIcon; product: string; title: string; body: string };
type Step = { icon: LucideIcon; title: string; body: string };
type ProductLink = { icon: LucideIcon; name: string; blurb: string; to: string };

const ECO_FACTS: EcoFact[] = [
  {
    icon: Repeat,
    product: "PP Woven Bags",
    title: "Woven for Reuse",
    body: "High tensile strength lets our standard PP bags handle multiple high-stress transit trips before reaching the end of their lifecycle — then they are fully recyclable as a mono-material.",
  },
  {
    icon: Zap,
    product: "BOPP Laminated",
    title: "Low-Temp Processing",
    body: "BOPP films melt at highly efficient temperatures, making the mechanical recycling process far more energy-efficient than many traditional plastics — saving fossil fuels at end of life.",
  },
  {
    icon: Factory,
    product: "FIBC Bulk Bags",
    title: "Multi-Trip Certified",
    body: "Our 6:1 safety-factor jumbo bags are engineered for heavy-duty reuse. Once retired, the virgin polypropylene is easily shredded and extruded back into premium granules.",
  },
];

const REBIRTH_STEPS: Step[] = [
  {
    icon: Truck,
    title: "Collection & Sorting",
    body: "Used sacks and offcuts are gathered and sorted by polymer type, keeping the PP and BOPP streams cleanly separated for high-quality recycling.",
  },
  {
    icon: Droplets,
    title: "Washing & Decontamination",
    body: "Material is washed to strip away product residue, dust and labels — meeting the cleanliness that genuine recycling demands.",
  },
  {
    icon: Flame,
    title: "Low-Temp Extrusion",
    body: "Clean flakes are melted at efficient, low temperatures and extruded, minimising the energy and fossil fuels consumed in reprocessing.",
  },
  {
    icon: Sparkles,
    title: "Granule Rebirth",
    body: "The melt is cut into premium polymer granules — ready to be woven into new packaging, diverting waste from landfill for a genuine second life.",
  },
];

const EXPLORE: ProductLink[] = [
  {
    icon: Package,
    name: "PP Woven Bags",
    blurb: "Recyclable mono-material sacks woven for strength and reuse.",
    to: `${PATHS.products}/pp-woven-bags`,
  },
  {
    icon: Layers,
    name: "BOPP Tube Bags",
    blurb: "Laminated woven bags that recycle at low, energy-efficient temperatures.",
    to: `${PATHS.products}/bopp-tube-bags`,
  },
  {
    icon: ShoppingBag,
    name: "PLWPP Carry Bags",
    blurb: "Durable, reusable woven carry bags — a lasting alternative to single-use plastic.",
    to: `${PATHS.products}/plwpp-carry-bags`,
  },
];

// Woven-weave motif for the green hero (matches the site's signature texture).
const weave =
  "repeating-linear-gradient(45deg, rgba(255,255,255,.07) 0 1px, transparent 1px 14px)," +
  "repeating-linear-gradient(-45deg, rgba(255,255,255,.07) 0 1px, transparent 1px 14px)";

export default function IAmRecyclable() {
  const t = useT();
  const { openQuote } = useLeadPopup();

  return (
    <>
      <Seo
        title="I AM RECYCLABLE"
        description="Engineering a circular economy through sustainable, 100% recyclable PP and BOPP packaging."
        path={PATHS.recyclable}
      />

      {/* ───────────────── A. Hero ───────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-800 to-green-600 text-white">
        <span className="absolute inset-0" style={{ backgroundImage: weave }} aria-hidden="true" />
        <div className="pointer-events-none absolute -right-24 -top-28 h-96 w-96 rounded-full bg-green-400/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl" />

        <div className="wrap relative py-20 text-center sm:py-28">
          <span className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] backdrop-blur">
            <Leaf className="h-4 w-4" />
            Circular Packaging
          </span>
          <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl">
            I AM RECYCLABLE
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-emerald-50/85">
            Engineering a circular economy through sustainable packaging.
          </p>

          <nav
            aria-label="Breadcrumb"
            className="mt-8 flex items-center justify-center gap-2 text-sm text-emerald-100/70"
          >
            <Link to={PATHS.home} className="transition-colors hover:text-white">
              {t.common.breadcrumbHome}
            </Link>
            <span aria-hidden="true">›</span>
            <span className="font-medium text-white">{t.nav.recyclable}</span>
          </nav>
        </div>
      </section>

      {/* ───────────────── B. Core philosophy ───────────────── */}
      <Section bg="white">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <p className="eyebrow flex items-center gap-2.5 text-emerald-600">
              <span className="h-px w-7 bg-current" />
              Our Philosophy
            </p>
            <h2 className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-ink sm:text-[2.5rem]">
              Reduce, Reutilize and Reprocess is the mantra of{" "}
              <span className="text-emerald-600">Marlsboro Group</span>.
            </h2>
            <div className="mt-6 flex flex-wrap gap-3">
              {["Reduce", "Reutilize", "Reprocess"].map((r) => (
                <span
                  key={r}
                  className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-green-50 px-4 py-1.5 text-sm font-semibold text-emerald-700"
                >
                  <Recycle className="h-4 w-4" />
                  {r}
                </span>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="space-y-5 text-[1.05rem] leading-relaxed text-muted">
              <p>
                For packaging to be genuinely recycled, it must meet strict requirements regarding
                separability, coloration, and cleanliness. Marlsboro Group is fulfilling these
                requirements with cutting-edge manufacturing technologies, ensuring our solutions are
                ready for a second life.
              </p>
              <p>
                Our PP and BOPP bags are 100% reusable and recyclable. BOPP can be recycled at
                remarkably low temperatures, saving intense amounts of fossil fuels and energy.
                Ultimately, our woven sacks are melted down and repurposed into premium polymer
                granules, preventing landfill waste.
              </p>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* ───────────────── C. Product-specific eco facts ───────────────── */}
      <Section bg="surface">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow flex items-center justify-center gap-2.5 text-emerald-600">
              <span className="h-px w-7 bg-current" />
              Built to be recycled
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-[2.5rem]">
              Every product, a second life
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Each format in our range is engineered so its material can be recovered, reprocessed
              and reborn.
            </p>
          </div>
        </FadeIn>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {ECO_FACTS.map((f, i) => {
            const Icon = f.icon;
            return (
              <FadeIn key={f.product} delay={i * 0.08}>
                <div className="group h-full rounded-2xl border border-emerald-100 bg-green-50/60 p-7 transition-shadow hover:shadow-[0_22px_46px_-24px_rgba(5,150,105,0.45)]">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-lg shadow-emerald-600/25">
                    <Icon className="h-7 w-7" />
                  </span>
                  <p className="mt-5 text-xs font-bold uppercase tracking-wider text-emerald-600">
                    {f.product}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-ink">{f.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{f.body}</p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </Section>

      {/* ───────────────── D. The rebirth process ───────────────── */}
      <Section bg="white">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow flex items-center justify-center gap-2.5 text-emerald-600">
              <span className="h-px w-7 bg-current" />
              The rebirth process
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-[2.5rem]">
              From used sack to new granule
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              A four-step journey that keeps polypropylene in use and out of landfill.
            </p>
          </div>
        </FadeIn>

        <div className="relative mt-16">
          {/* Connector line (desktop only) */}
          <div
            className="absolute left-0 right-0 top-8 hidden h-0.5 bg-emerald-100 md:block"
            aria-hidden="true"
          />
          <div className="relative grid gap-10 md:grid-cols-4 md:gap-6">
            {REBIRTH_STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <FadeIn key={s.title} delay={i * 0.1}>
                  <div className="text-center md:text-left">
                    <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-lg shadow-emerald-600/25 ring-8 ring-white md:mx-0">
                      <Icon className="h-8 w-8" />
                    </span>
                    <p className="mt-4 text-xs font-bold uppercase tracking-wider text-emerald-600">
                      Step {i + 1}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-ink">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </Section>

      {/* ───────────────── Explore products ───────────────── */}
      <Section bg="surface">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow flex items-center justify-center gap-2.5 text-emerald-600">
              <span className="h-px w-7 bg-current" />
              Explore the range
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-[2.5rem]">
              Recyclable by design
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Discover the products engineered for a circular lifecycle.
            </p>
          </div>
        </FadeIn>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {EXPLORE.map((p, i) => {
            const Icon = p.icon;
            return (
              <FadeIn key={p.name} delay={i * 0.08}>
                <Link
                  to={p.to}
                  className="group flex h-full flex-col rounded-2xl border border-emerald-100 bg-white p-7 transition duration-200 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-[0_22px_46px_-24px_rgba(5,150,105,0.5)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-emerald-500/60 motion-reduce:transition-none"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50 text-emerald-600 transition-colors group-hover:bg-emerald-600 group-hover:text-white">
                    <Icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-ink">{p.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.blurb}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wide text-emerald-600">
                    {t.cta.learnMore}
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" />
                  </span>
                </Link>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn>
          <div className="mt-12 text-center">
            <Link
              to={PATHS.products}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-600 px-7 py-3.5 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-600 hover:text-white"
            >
              {t.cta.allProducts}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </FadeIn>
      </Section>

      {/* ───────────────── Green CTA band ───────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-800 to-green-600 text-white">
        <span className="absolute inset-0" style={{ backgroundImage: weave }} aria-hidden="true" />
        <div className="wrap relative py-16 text-center sm:py-20">
          <Recycle className="mx-auto h-10 w-10 text-white/90" />
          <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Ready to switch to recyclable packaging?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-emerald-50/85">
            Tell us your requirement and our team will respond within one business day.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={openQuote}
              className="rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-emerald-700 shadow-lg transition-transform hover:-translate-y-0.5"
            >
              {t.cta.quote}
            </button>
            <Link
              to={PATHS.contact}
              className="rounded-full border border-white/40 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              {t.cta.getInTouch}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
