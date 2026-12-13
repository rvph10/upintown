import type { Locale, Localized } from "./i18n";

export const routes = {
  home: { fr: "/", en: "/en" },
  services: { fr: "/services", en: "/en/services" },
  websiteCreation: { fr: "/services/creation-site-internet", en: "/en/services/website-creation" },
  websiteCare: { fr: "/services/entretien-site-internet", en: "/en/services/website-care" },
  localSeo: { fr: "/services/referencement-local", en: "/en/services/local-seo" },
  pricing: { fr: "/tarifs", en: "/en/pricing" },
  projects: { fr: "/projets", en: "/en/projects" },
  blog: { fr: "/blog", en: "/en/blog" },
  contact: { fr: "/contact", en: "/en/contact" },
  legalNotice: { fr: "/mentions-legales", en: "/en/legal-notice" },
  privacy: { fr: "/confidentialite", en: "/en/privacy" },
  terms: { fr: "/conditions-generales", en: "/en/terms" },
  robot: { fr: "/robot", en: "/en/robot" },
  // Unlisted: sent to website clients only, never linked from the site.
  questionnaire: { fr: "/questionnaire", en: "/en/questionnaire" },
} as const satisfies Record<string, Localized>;

export type RouteId = keyof typeof routes;

export function path(route: RouteId, locale: Locale): string {
  return routes[route][locale];
}

export function projectPath(slug: string, locale: Locale): string {
  return `${routes.projects[locale]}/${slug}`;
}

export function postPath(slug: string, locale: Locale): string {
  return `${routes.blog[locale]}/${slug}`;
}
