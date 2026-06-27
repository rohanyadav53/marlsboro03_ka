import { Recycle, Trash2, Zap, Truck, Sparkles, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useT } from "../i18n/I18nContext";
import { Seo } from "../components/Seo";
import PageHero from "../components/PageHero";
import { Section } from "../components/ui";
import { FadeIn } from "../components/Motion";
import { CtaBand } from "../components/blocks";
import { PATHS } from "../i18n/navigation";

const ICONS: LucideIcon[] = [Recycle, Trash2, Zap, Truck, Sparkles, ShieldCheck];

export default function Sustainability() {
  const t = useT();
  return (
    <>
      <Seo title={t.sustainability.hero.heading} description={t.sustainability.hero.sub} path={PATHS.sustainability} />
      <PageHero
        eyebrow={t.sustainability.hero.eyebrow}
        title={t.sustainability.hero.heading}
        sub={t.sustainability.hero.sub}
        crumbs={[{ label: t.nav.sustainability }]}
      />
      <Section bg="white">
        <FadeIn>
          <p className="mx-auto max-w-3xl text-center text-lg leading-relaxed text-muted">
            {t.sustainability.intro}
          </p>
        </FadeIn>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.sustainability.pillars.map((p, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <FadeIn key={p.name} delay={(i % 3) * 0.07}>
                <div className="h-full rounded-2xl border border-line bg-surface p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-ink">{p.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.desc}</p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
