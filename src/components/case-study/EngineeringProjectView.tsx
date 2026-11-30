import CaseHero from "@/components/case-study/CaseHero";
import CaseText from "@/components/case-study/CaseText";
import MoreWork from "@/components/case-study/MoreWork";
import styles from "@/components/case-study/CaseStudy.module.css";
import BottomBlur from "@/components/layout/BottomBlur";
import Appear from "@/components/motion/Appear";
import CustomCursor from "@/components/motion/CustomCursor";
import CtaSection from "@/components/sections/CtaSection";
import GlowCard from "@/components/ui/GlowCard";
import PrimaryButton from "@/components/ui/PrimaryButton";
import TopGlow from "@/components/ui/TopGlow";
import { localizeHref } from "@/config/site";
import { ENGINEERING_PROJECTS, type EngineeringImage, type EngineeringProject } from "@/content/engineering";
import { breadcrumbJsonLd, jsonLdHtml } from "@/lib/structured-data";

const bullets = (items: string[]) => items.map((i) => `• ${i}`).join("\n");

function Shots({ images }: { images: EngineeringImage[] }) {
  if (!images.length) return null;
  return (
    <div className={styles.shots}>
      {images.map((image) => (
        <GlowCard key={image.src} media plain className={image.portrait ? `${styles.shot} ${styles.shotPortrait}` : styles.shot}>
          <img className={styles.shotImage} src={image.src} alt={image.alt} loading="lazy" decoding="async" />
        </GlowCard>
      ))}
    </div>
  );
}

/**
 * Engineering project page (English only), built from the case-study
 * design system: hero with facts card, cover, overview with key
 * capabilities, project sections, real screenshots, links, related work
 * and the contact call to action.
 */
export default function EngineeringProjectView({ project }: { project: EngineeringProject }) {
  const lang = "en" as const;
  const [name, rest] = project.title.split(" — ");
  const first = project.links[0];
  const related = ENGINEERING_PROJECTS.filter(
    (p) => p.slug !== project.slug && p.verified && p.filters.some((f) => project.filters.includes(f)),
  ).slice(0, 2);

  return (
    <main style={{ position: "relative", backgroundColor: "#000" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdHtml(
          breadcrumbJsonLd(lang, [
            ["Home", "/"],
            ["Our Work", "/portfolio"],
            [project.name, `/portfolio/${project.slug}`],
          ]),
        )}
      />
      <TopGlow />
      <section className={styles.main}>
        <div className={styles.spacer} />
        <div className={styles.container}>
          <div className={styles.story}>
            <CaseHero
              lang={lang}
              badge={{ chip: "WORK", label: "ENGINEERING" }}
              copy={{
                title: rest ? [name, rest] : [name],
                intro: project.intro,
                tags: project.tags,
                facts: [
                  { label: "Project", value: project.name },
                  { label: "Category", value: project.category },
                  { label: "Scope", value: project.capabilities.slice(0, 2).join(" · ") },
                ],
                button: first ? { label: first.label, href: first.href } : { label: "Discuss Your Project", href: "/contact" },
              }}
            />
            <Appear delay={1.0} style={{ width: "100%" }}>
              <GlowCard media className={styles.shot}>
                <img className={styles.shotImage} src={project.cover.src} alt={project.cover.alt} loading="eager" decoding="async" />
              </GlowCard>
            </Appear>

            <CaseText
              block={{
                title: "Overview",
                text: project.overview,
                subs: [{ title: "Key Capabilities", chip: "SCOPE", text: bullets(project.capabilities) }],
              }}
            />

            {project.sections?.map((section) => (
              <div key={section.title} style={{ display: "contents" }}>
                <CaseText
                  block={{
                    title: section.title,
                    text: section.text,
                    subs: section.points ? [{ title: section.pointsTitle ?? "What It Includes", text: bullets(section.points) }] : [],
                  }}
                />
                {section.images && <Shots images={section.images} />}
              </div>
            ))}

            <Shots images={project.gallery} />

            {project.links.length > 0 && (
              <section className={styles.textBlock}>
                <div className={styles.mainText}>
                  <h3>Project Links</h3>
                  <span className={styles.textLine} aria-hidden="true" />
                  <div className={styles.links}>
                    {project.links.map((link) => (
                      <PrimaryButton key={link.href} href={link.href} external arrow>
                        {link.label}
                      </PrimaryButton>
                    ))}
                  </div>
                </div>
              </section>
            )}
          </div>
          {related.length > 0 && (
            <>
              <span className={styles.separator} aria-hidden="true" />
              <MoreWork
                title="Related Engineering Work"
                button={{ label: "View All Work", href: `${localizeHref("/portfolio", lang)}#engineering-work` }}
                items={related.map((p) => ({
                  href: localizeHref(`/portfolio/${p.slug}`, lang),
                  title: p.name,
                  tag: p.tags[0].toUpperCase(),
                  image: p.cover.src,
                }))}
              />
            </>
          )}
        </div>
      </section>
      <CtaSection
        content={{
          badge: "LET’S TALK",
          title: ["Planning a Similar", "Platform or Product?"],
          text: "Tell us about your users, workflows and existing systems. We’ll help you define a practical starting point.",
          button: "Discuss Your Project",
          href: localizeHref("/contact", lang),
        }}
      />
      <BottomBlur />
      <CustomCursor />
    </main>
  );
}
