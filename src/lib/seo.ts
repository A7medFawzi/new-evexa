import type { Metadata } from "next";
import { DEFAULT_LANG, LANGS, SITE_NAME, SITE_URL, localizeHref, type Lang } from "@/config/site";

export const OG_IMAGE = { url: "/images/brand/og-image.jpg", width: 1200, height: 630, alt: SITE_NAME };

const OG_LOCALE: Record<Lang, string> = { en: "en_US", ar: "ar_SA" };

/** Absolute URL for a site path ("/ar/about" -> "https://evexa.tech/ar/about"). */
export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path === "/" ? "" : path}`;
}

/** hreflang map for a route (without language prefix), x-default -> English. */
export function languageAlternates(route: string, langs: readonly Lang[] = LANGS): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const lang of langs) languages[lang] = localizeHref(route, lang);
  languages["x-default"] = localizeHref(route, langs.includes(DEFAULT_LANG) ? DEFAULT_LANG : langs[0]);
  return languages;
}

/**
 * Per-page metadata: title, description, canonical URL, hreflang links,
 * Open Graph and Twitter cards. `route` is the path without the language
 * prefix ("/", "/about", "/portfolio/albetar"). `absoluteTitle` bypasses the
 * layout's "%s | EVEXA" template (used by the home page).
 */
export function pageMetadata({
  lang,
  route,
  title,
  description,
  absoluteTitle = false,
  image,
  langs = LANGS,
  noindex = false,
}: {
  lang: Lang;
  route: string;
  title: string;
  description: string;
  absoluteTitle?: boolean;
  /** 1200x630 share image for this page (defaults to the site image) */
  image?: string;
  /** languages this page exists in (hreflang); defaults to all */
  langs?: readonly Lang[];
  /** keep the page out of search results */
  noindex?: boolean;
}): Metadata {
  const url = localizeHref(route, lang);
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const shareImage = image ? { ...OG_IMAGE, url: image, alt: title } : OG_IMAGE;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages: languageAlternates(route, langs) },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      url,
      title: fullTitle,
      description,
      locale: OG_LOCALE[lang],
      alternateLocale: langs.filter((l) => l !== lang).map((l) => OG_LOCALE[l]),
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [shareImage.url],
    },
  };
}
