"use client";

import { useSearchParams } from "next/navigation";
import { ENGINEERING_FILTERS, type EngineeringFilter } from "@/content/engineering";
import EngineeringWork from "./EngineeringWork";

/** Engineering Work opened on the filter named in the URL ("?filter=saas"), e.g. from the footer links. */
export default function EngineeringWorkFromUrl() {
  const wanted = useSearchParams().get("filter");
  const initial = ENGINEERING_FILTERS.some((f) => f.key === wanted) ? (wanted as EngineeringFilter) : "all";
  // a new filter in the URL starts the grid afresh on that filter
  return <EngineeringWork key={initial} initial={initial} />;
}
