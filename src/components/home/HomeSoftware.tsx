import type { ReactNode } from "react";
import { AnalyticsIcon, BuildIcon, ConnectedSystemsIcon, DevicesIcon, IntegrationsIcon } from "@/components/ui/icons";
import { localizeHref, type Lang } from "@/config/site";
import type { HomeSoftwareCopy } from "@/content/home";
import SectionHeading from "./SectionHeading";
import styles from "./HomeSoftware.module.css";

/** Card icons, in card order (platforms, web & mobile, dashboards, integrations). */
const ICONS: ReactNode[] = [
  <ConnectedSystemsIcon key="p" size={18} />,
  <DevicesIcon key="d" size={18} />,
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
