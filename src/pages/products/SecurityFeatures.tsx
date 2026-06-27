import { ShieldCheck, Eye, Hash, QrCode, Fingerprint, Shield } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useT } from "../../i18n/I18nContext";
import { Seo } from "../../components/Seo";
import PageHero from "../../components/PageHero";
import { Section, SectionHeading } from "../../components/ui";
import { FadeIn } from "../../components/Motion";
import { CtaBand } from "../../components/blocks";
import { PATHS } from "../../i18n/navigation";

const ICONS: LucideIcon[] = [ShieldCheck, QrCode, Hash, Fingerprint, Shield, Eye];

export default function SecurityFeatures() {
  const t = useT();
  const p = t.products.security;
  return (
    <>
      <Seo title={p.hero.heading} path={PATHS.security} />
      <PageHero
        eyebrow={p.hero.eyebrow}
        title={p.hero.heading}
        crumbs={[{ label: t.nav.products, to: PATHS.products }, { label: p.hero.heading }]}
      />
      <Section bg="white">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <SectionHeading eyebrow={t.products.hero.eyebrow} title={p.itemsHeading} sub={p.intro} />
          </div>
        </FadeIn>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {p.items.map((s, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <FadeIn key={s.name} delay={(i % 3) * 0.07}>
                <div className="h-full rounded-2xl bg-grad-dark p-6 text-white">
                  <Icon className="h-7 w-7 text-blue-400" />
                  <h3 className="mt-4 font-display text-lg font-bold">{s.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{s.desc}</p>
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
