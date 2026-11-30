"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import SectionHeading from "@/components/home/SectionHeading";
import { ArrowUpRightIcon, BuildIcon } from "@/components/ui/icons";
import { localizeHref } from "@/config/site";
import { ENGINEERING_FILTERS, ENGINEERING_PROJECTS, ENGINEERING_WORK_COPY, type EngineeringFilter } from "@/content/engineering";
import cards from "@/components/home/HomeEngineering.module.css";
import styles from "./EngineeringWork.module.css";

/**
 * Our Work, Section B: the team's engineering projects in a compact grid
 * with category filters. A project can match several filters; "All Work"
 * is the default.
 */
export default function EngineeringWork() {
  const copy = ENGINEERING_WORK_COPY;
  const [filter, setFilter] = useState<EngineeringFilter | "all">("all");
  // "?filter=saas#engineering-work" (footer links) opens a category
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("filter");
    if (wanted && ENGINEERING_FILTERS.some((f) => f.key === wanted)) setFilter(wanted as EngineeringFilter);
  }, []);
  // unverified projects stay off the grid until the owner confirms them
  const shown = ENGINEERING_PROJECTS.filter((p) => p.verified && (filter === "all" || p.filters.includes(filter)));

  return (
    <section id="engineering-work" className={styles.section}>
      <SectionHeading icon={<BuildIcon />} badge={copy.badge} title={copy.title} body={copy.body} />
      <div className={styles.filters} role="group" aria-label="Filter engineering work">
        {ENGINEERING_FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            className={filter === f.key ? `${styles.filter} ${styles.active}` : styles.filter}
            aria-pressed={filter === f.key}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className={styles.grid} aria-live="polite">
        {shown.map((project) => (
          <Link key={project.slug} href={localizeHref(`/portfolio/${project.slug}`, "en")} className={cards.project} data-cursor="view">
            <span className={cards.frame}>
              <img src={project.cover.src} alt={project.cover.alt} loading="lazy" decoding="async" />
            </span>
            <span className={cards.body}>
              <span className={styles.category}>{project.category}</span>
              <span className={cards.name}>{project.title}</span>
              <span className={cards.text}>{project.description}</span>
              <span className={cards.view}>
                {copy.cta}
                <ArrowUpRightIcon size={12} />
              </span>
            </span>
          </Link>
        ))}
        {shown.length === 0 && <p className={styles.empty}>{copy.empty}</p>}
      </div>
    </section>
  );
}
