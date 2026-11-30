import type { ReactNode } from "react";
import { AnalyticsIcon, BuildIcon, ConnectedSystemsIcon, IntegrationsIcon } from "@/components/ui/icons";
import { localizeHref, type Lang } from "@/config/site";
import type { HomeSoftwareCopy } from "@/content/home";
import SectionHeading from "./SectionHeading";
import styles from "./HomeSoftware.module.css";

/** Web & mobile — a monitor and a phone (Phosphor-style fill, 256 grid). */
function DevicesIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="currentColor" fillRule="evenodd" aria-hidden="true" focusable="false">
      <path d="M28,40H140a12,12,0,0,1,12,12v88a12,12,0,0,1-12,12H28a12,12,0,0,1-12-12V52A12,12,0,0,1,28,40Zm4,16v80H136V56ZM56,168h56v16H56ZM180,72h48a12,12,0,0,1,12,12V212a12,12,0,0,1-12,12H180a12,12,0,0,1-12-12V84A12,12,0,0,1,180,72Zm4,16V208h40V88Z" />
    </svg>
  );
}

/** Card icons, in card order (platforms, web & mobile, dashboards, integrations). */
const ICONS: ReactNode[] = [
  <ConnectedSystemsIcon key="p" size={18} />,
  <DevicesIcon key="d" />,
  <AnalyticsIcon key="a" size={18} />,
  <IntegrationsIcon key="i" size={18} />,
];

/**
 * "Beyond AI": the software EVEXA designs and builds directly, as four
 * compact cards under the AI solutions.
 */
export default function HomeSoftware({ copy, lang }: { copy: HomeSoftwareCopy; lang: Lang }) {
  return (
    <section id="software-engineering" className={styles.section}>
      <SectionHeading
        icon={<BuildIcon />}
        badge={copy.badge}
        title={copy.title}
        body={copy.body}
        button={{ label: copy.button.label, href: localizeHref(copy.button.href, lang) }}
      />
      <div className={styles.grid}>
        {copy.cards.map((card, i) => (
          <article key={card.title} className={styles.card}>
            <span className={styles.highlight} aria-hidden="true" />
            <span className={styles.icon} aria-hidden="true">
              {ICONS[i]}
            </span>
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
