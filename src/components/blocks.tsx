import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { useT } from "../i18n/I18nContext";
import { STATS } from "../i18n/site";
import {
  INDUSTRIES,
  PATHS,
  PRODUCT_CATEGORIES,
  industryPath,
} from "../i18n/navigation";
import { useLeadPopup } from "./LeadPopup";
import CountUp from "./CountUp";
import { FadeIn } from "./Motion";
import { Button, Peak } from "./ui";

/* ---------------- Stats band ---------------- */
export function StatsBand({ overlap = false }: { overlap?: boolean }) {
  const t = useT();
  return (
    <div className={`wrap relative z-20 ${overlap ? "-mt-16" : ""}`}>
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-line shadow-xl ring-1 ring-ink/5 lg:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.key} className="bg-white p-6 text-center sm:p-7">
            <div className="font-display text-3xl font-extrabold text-blue sm:text-[2.5rem]">
              <CountUp end={s.value} suffix={s.suffix} />
            </div>
            <div className="eyebrow mt-2 justify-center text-muted">{t.stats[s.key]}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Process steps ---------------- */
export function ProcessSteps() {
  const t = useT();
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {t.about.process.steps.map((step, i) => (
        <FadeIn key={step.name} delay={i * 0.08}>
          <div className="relative h-full rounded-2xl border border-line bg-white p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-grad-dark font-mono text-lg font-bold text-white">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h4 className="mt-4 font-display text-lg font-bold text-ink">{step.name}</h4>
            <p className="mt-2 text-sm leading-relaxed text-muted">{step.desc}</p>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}

/* ---------------- Product category cards ---------------- */
export function ProductCards() {
  const t = useT();
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {PRODUCT_CATEGORIES.map(({ id, to, icon: Icon }, i) => {
        const c = t.products.categories[id];
        return (
          <FadeIn key={id} delay={i * 0.07}>
            <Link
              to={to}
              className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition-all hover:-translate-y-1 hover:border-blue/30 hover:shadow-xl"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-grad-dark text-white">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-ink">{c.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{c.tagline}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue">
                {t.cta.learnMore}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </FadeIn>
        );
      })}
    </div>
  );
}

/* ---------------- Industry cards ---------------- */
export function IndustryCards() {
  const t = useT();
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {INDUSTRIES.map(({ id, slug, icon: Icon }, i) => (
        <FadeIn key={slug} delay={(i % 4) * 0.07}>
          <Link
            to={industryPath(slug)}
            className="group h-full rounded-2xl border border-line bg-surface p-6 transition-all hover:border-blue/30 hover:bg-white hover:shadow-lg"
          >
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue transition-colors group-hover:bg-blue group-hover:text-white">
              <Icon className="h-6 w-6" />
            </span>
            <h3 className="mt-4 font-display text-base font-bold text-ink">{t.industries.items[id].name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{t.industries.items[id].lead}</p>
          </Link>
        </FadeIn>
      ))}
    </div>
  );
}

/* ---------------- Values ---------------- */
export function ValuesList() {
  const t = useT();
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {t.about.values.items.map((v, i) => (
        <FadeIn key={v.name} delay={(i % 3) * 0.07}>
          <div className="h-full rounded-2xl border border-line bg-white p-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-50 text-red">
              <Check className="h-5 w-5" strokeWidth={2.4} />
            </span>
            <h3 className="mt-4 font-display text-base font-bold text-ink">{v.name}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{v.desc}</p>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}

/* ---------------- Certifications grid ---------------- */
export function CertGrid() {
  const t = useT();
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {t.certifications.items.map((c, i) => (
        <FadeIn key={c.code} delay={(i % 3) * 0.07}>
          <div className="flex h-full gap-4 rounded-2xl border border-line bg-white p-6">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-grad-dark font-mono text-xs font-bold text-white">
              {c.code.split(" ")[0]}
            </span>
            <div>
              <h3 className="font-display text-base font-bold text-ink">{c.code}</h3>
              <p className="text-xs font-bold uppercase tracking-wide text-red">{c.label}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{c.desc}</p>
            </div>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}

/* ---------------- Final CTA band ---------------- */
export function CtaBand() {
  const t = useT();
  const { openQuote } = useLeadPopup();
  return (
    <section className="bg-grad-dark relative overflow-hidden">
      <div className="weave absolute inset-0 opacity-50" />
      <div className="wrap relative py-16 text-center sm:py-20">
        <Peak className="mx-auto h-6 w-16 text-red" />
        <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          {t.home.finalCta.heading}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">{t.home.finalCta.body}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button onClick={openQuote} variant="primary">{t.cta.quote}</Button>
          <Button to={PATHS.products} variant="lightOutline">{t.cta.explore}</Button>
        </div>
      </div>
    </section>
  );
}
