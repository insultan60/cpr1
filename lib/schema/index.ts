/* Structured data (JSON-LD) for each page, from the drzcpr schema files
 * supplied in December 2026. Placeholder fields in those files (logo, street
 * address, social profiles, prices, instructor name) were left out rather than
 * published as placeholders; add them here once the client supplies them.
 * FAQPage markup is not in these files: each page builds it from the FAQs it
 * actually shows (faqSchema in app/components/ui.tsx). */
import site from "./site.json";
import home from "./home.json";
import courses from "./courses.json";
import bls from "./bls.json";
import heartsaver from "./heartsaver-cpr-first-aid-aed.json";
import pediatric from "./pediatric-first-aid-cpr-aed.json";
import groupTraining from "./group-training.json";
import schedule from "./schedule.json";
import about from "./about.json";
import faq from "./faq.json";
import contact from "./contact.json";
import cancellationPolicy from "./cancellation-policy.json";

export const SCHEMA = {
  site,
  home,
  courses,
  groupTraining,
  schedule,
  about,
  faq,
  contact,
  cancellationPolicy,
};

export const COURSE_SCHEMA: Record<string, { "@context": string; "@graph": Record<string, unknown>[] }> = {
  bls,
  "heartsaver-cpr-first-aid-aed": heartsaver,
  "pediatric-first-aid-cpr-aed": pediatric,
};

/** A course page's graph, with the WebPage name and description taken from the
 *  page's real title tag and meta description. */
export function courseSchema(slug: string, title: string, description: string) {
  const s = COURSE_SCHEMA[slug];
  if (!s) return null;
  return {
    ...s,
    "@graph": s["@graph"].map((n) => (n["@type"] === "WebPage" ? { ...n, name: title, description } : n)),
  };
}
