import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Quote } from "lucide-react";
import { Link } from "react-router-dom";
import { useT } from "../i18n/I18nContext";
import { useLeadPopup } from "../components/LeadPopup";
import { Seo } from "../components/Seo";
import { Section, SectionHeading, Button, ImagePlaceholder, Peak } from "../components/ui";
import { FadeIn } from "../components/Motion";
import {
  StatsBand,
  ProductCards,
  IndustryCards,
  ProcessSteps,
  CtaBand,
} from "../components/blocks";
import { PATHS } from "../i18n/navigation";
import { Factory, Layers, Recycle } from "lucide-react";

export default function Home() {
  const t = useT();
  const { openQuote } = useLeadPopup();
  const reduce = useReducedMotion();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const rise = (delay: number): any =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] } };

  return (
    <>
      <Seo />

      {/* Hero */}
      <section className="bg-grad-hero relative overflow-hidden pb-32 pt-16 sm:pt-24">
        <div className="weave weave-drift absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-red/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-blue-400/20 blur-3xl" />
        <div className="wrap relative">
          <div className="mx-auto max-w-3xl text-center">
            <motion.p
              {...rise(0)}
              className="eyebrow inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-white/90 backdrop-blur"
            >
              <Peak className="h-3 w-8 text-[#ff8a82]" />
              {t.hero.eyebrow}
            </motion.p>
            <motion.h1
              {...rise(0.08)}
              className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-6xl"
            >
              {t.hero.heading}
            </motion.h1>
            <motion.p {...rise(0.16)} className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
              {t.hero.intro}
            </motion.p>
            <motion.div {...rise(0.24)} className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button to={PATHS.products} variant="primary">{t.hero.ctaProducts}</Button>
              <Button onClick={openQuote} variant="lightOutline">{t.hero.ctaQuote}</Button>
            </motion.div>
          </div>
        </div>
      </section>

      <StatsBand overlap />

      {/* About teaser */}
      <Section bg="white">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <SectionHeading eyebrow={t.home.about.eyebrow} title={t.home.about.heading} align="start" />
            <p className="mt-5 text-lg leading-relaxed text-muted">{t.home.about.body}</p>
            <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {t.about.values.items.slice(0, 6).map((v) => (
                <li key={v.name} className="flex items-center gap-2 text-sm font-medium text-ink/80">
                  <span className="h-1.5 w-1.5 rounded-full bg-red" />
                  {v.name}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button to={PATHS.about} variant="outline" icon={ArrowRight}>{t.nav.about}</Button>
            </div>
          </FadeIn>
          <FadeIn delay={0.12}>
            <ImagePlaceholder ratio="4/3" icon={Factory} caption={t.common.photoCaption} />
            <figure className="mt-5 rounded-2xl border border-line bg-surface p-6">
              <Quote className="h-7 w-7 text-red" />
              <blockquote className="mt-3 text-sm leading-relaxed text-ink/75">
                {t.about.founder.body.slice(0, 150)}…
              </blockquote>
              <figcaption className="mt-3 text-xs font-semibold text-muted">{t.about.founder.cite}</figcaption>
            </figure>
          </FadeIn>
        </div>
      </Section>

      {/* Products teaser */}
      <Section bg="surface">
        <FadeIn>
          <SectionHeading eyebrow={t.home.products.eyebrow} title={t.home.products.heading} sub={t.home.products.body} />
        </FadeIn>
        <div className="mt-14">
          <ProductCards />
        </div>
        <div className="mt-10 text-center">
          <Button to={PATHS.products} variant="outline" icon={ArrowRight}>{t.cta.allProducts}</Button>
        </div>
      </Section>

      {/* Industries teaser */}
      <Section bg="white">
        <FadeIn>
          <SectionHeading eyebrow={t.home.industries.eyebrow} title={t.home.industries.heading} sub={t.home.industries.body} />
        </FadeIn>
        <div className="mt-14">
          <IndustryCards />
        </div>
        <div className="mt-10 text-center">
          <Button to={PATHS.industries} variant="outline" icon={ArrowRight}>{t.cta.allIndustries}</Button>
        </div>
      </Section>

      {/* Process */}
      <Section bg="surface">
        <FadeIn>
          <SectionHeading eyebrow={t.home.process.eyebrow} title={t.home.process.heading} sub={t.home.process.body} />
        </FadeIn>
        <div className="mt-14">
          <ProcessSteps />
        </div>
      </Section>

      {/* Sustainability teaser */}
      <Section bg="white">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <ImagePlaceholder ratio="4/3" icon={Layers} caption={t.common.photoCaption} />
          </FadeIn>
          <FadeIn delay={0.1}>
            <SectionHeading eyebrow={t.home.sustainability.eyebrow} title={t.home.sustainability.heading} align="start" />
            <p className="mt-5 text-lg leading-relaxed text-muted">{t.home.sustainability.body}</p>
            <ul className="mt-6 space-y-2.5">
              {t.sustainability.pillars.slice(0, 4).map((p) => (
                <li key={p.name} className="flex items-center gap-2.5 text-sm font-medium text-ink/80">
                  <Recycle className="h-4 w-4 text-emerald-600" />
                  {p.name}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button to={PATHS.sustainability} variant="outline" icon={ArrowRight}>{t.nav.sustainability}</Button>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* Certifications strip */}
      <Section bg="surface">
        <div className="flex flex-col items-center gap-6 rounded-3xl border border-line bg-white p-8 text-center sm:p-10">
          <FadeIn>
            <SectionHeading eyebrow={t.home.certifications.eyebrow} title={t.home.certifications.heading} />
          </FadeIn>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {t.certifications.items.map((c) => (
              <span key={c.code} className="rounded-lg border border-line bg-surface px-4 py-2 font-mono text-sm font-semibold text-ink/70">
                {c.code}
              </span>
            ))}
          </div>
          <Link to={PATHS.certifications} className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue hover:underline">
            {t.cta.learnMore}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
