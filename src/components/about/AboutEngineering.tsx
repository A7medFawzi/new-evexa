import SectionHeading from "@/components/home/SectionHeading";
import { BuildIcon } from "@/components/ui/icons";
import { localizeHref } from "@/config/site";
import { ENGINEERING_ABOUT } from "@/content/engineering";
import styles from "./AboutEngineering.module.css";

/** About (English): the engineering capabilities behind EVEXA's AI work, under the same brand. */
export default function AboutEngineering() {
  const copy = ENGINEERING_ABOUT;
  return (
    <section id="engineering-foundation" className={styles.section}>
      <SectionHeading
        icon={<BuildIcon />}
        badge={copy.badge}
        title={copy.title}
        body={copy.body}
        button={{ label: copy.button.label, href: localizeHref(copy.button.href, "en") }}
      />
    </section>
  );
}
