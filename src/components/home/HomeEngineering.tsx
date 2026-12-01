import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRightIcon, BagIcon, BuildIcon, CloudIcon, ConnectedSystemsIcon, DevicesIcon } from "@/components/ui/icons";
import PrimaryButton from "@/components/ui/PrimaryButton";
import { localizeHref, type Lang } from "@/config/site";
import { ENGINEERING_HOME, HOME_ENGINEERING } from "@/content/engineering";
import SectionHeading from "./SectionHeading";
import soft from "./HomeEngineeringCards.module.css";
import styles from "./HomeEngineering.module.css";

const ICONS: Record<string, ReactNode> = {
  platform: <ConnectedSystemsIcon size={18} />,
  commerce: <BagIcon size={18} />,
  devices: <DevicesIcon size={18} />,
  cloud: <CloudIcon size={18} />,
};

/**
 * "Engineering Capabilities" (English home page): four compact capability
 * cards, then four selected engineering projects and a link to the
 * Engineering Work section of Our Work. Kept quieter than the AI solutions.
 */
export default function HomeEngineering({ lang }: { lang: Lang }) {
  const copy = ENGINEERING_HOME[lang];
  // project pages are English-only for now; Arabic cards link to them directly
  const href = (path: string) => (path.startsWith("/en/") ? path : localizeHref(path, lang));
  return (
    <section id="engineering-capabilities" className={soft.section}>
      <SectionHeading icon={<BuildIcon />} badge={copy.badge} title={[...copy.title]} body={copy.body} />
      <div className={soft.grid}>
        {copy.cards.map((card) => (
          <article key={card.title} className={soft.card}>
            <span className={soft.highlight} aria-hidden="true" />
            <span className={soft.icon} aria-hidden="true">
              {ICONS[card.icon]}
            </span>
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </article>
        ))}
      </div>

      <div className={styles.work}>
        <div className={styles.workHead}>
          <span className={styles.eyebrow}>{copy.work.badge}</span>
          <h3 className={styles.workTitle}>{copy.work.title}</h3>
          <p className={styles.workBody}>{copy.work.body}</p>
        </div>
        <div className={styles.projects}>
          {HOME_ENGINEERING.map((project) => {
            const card = lang === "ar" ? project.homeAr! : project.home!;
            return (
            <Link key={project.slug} href={`/en/portfolio/${project.slug}`} className={styles.project} data-cursor="view">
              <span className={styles.frame}>
                <img src={project.cover.src} alt={project.cover.alt} loading="lazy" decoding="async" />
              </span>
              <span className={styles.body}>
                <span className={styles.name}>{card.title}</span>
                <span className={styles.text}>{card.description}</span>
                <span className={styles.tags}>
                  {card.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </span>
                <span className={styles.view}>
                  {copy.work.cta}
                  <ArrowUpRightIcon size={12} />
                </span>
              </span>
            </Link>
            );
          })}
        </div>
        <PrimaryButton href={href(copy.button.href)}>{copy.button.label}</PrimaryButton>
      </div>
    </section>
  );
}
