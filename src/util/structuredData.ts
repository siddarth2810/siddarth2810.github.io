import profile from "../constants/profile.json";
import socials from "../constants/socials.json";

interface PageInfo {
  site: URL;
  canonical: URL;
  title: string;
  description: string;
  type: "website" | "article";
  image: URL;
  publishedAt?: Date;
  updatedAt?: Date;
  tags: string[];
}

const PROFILE_SITES = ["github", "linkedin", "twitter"];

/** "Projects • Siddarth Gundu" → "Projects" */
const shortTitle = (title: string) => title.split(" • ")[0];

/**
 * schema.org data for search engines and AI crawlers: who the site is about,
 * what this page is, and where it sits in the site.
 */
export const getStructuredData = (page: PageInfo) => {
  const home = page.site.href;
  const url = page.canonical.href;
  const personId = `${home}#person`;
  const websiteId = `${home}#website`;
  const isHome = url === home;
  const isArticle = page.type === "article";

  const person = {
    "@type": "Person",
    "@id": personId,
    name: profile.name,
    url: home,
    description: profile.summary,
    jobTitle: profile.jobTitle,
    worksFor: { "@type": "Organization", ...profile.employer },
    knowsAbout: profile.knowsAbout,
    sameAs: [
      ...socials
        .filter((social) => PROFILE_SITES.includes(social.name))
        .map((social) => social.url),
      ...profile.otherProfiles,
    ],
  };

  const website = {
    "@type": "WebSite",
    "@id": websiteId,
    name: profile.name,
    url: home,
    inLanguage: "en",
    publisher: { "@id": personId },
  };

  const base = {
    "@id": `${url}#page`,
    url,
    description: page.description,
    inLanguage: "en",
    isPartOf: { "@id": websiteId },
  };

  const content = isArticle
    ? {
        ...base,
        "@type": "BlogPosting",
        headline: shortTitle(page.title),
        image: page.image.href,
        mainEntityOfPage: url,
        datePublished: page.publishedAt?.toISOString(),
        dateModified: (page.updatedAt ?? page.publishedAt)?.toISOString(),
        keywords: page.tags,
        author: { "@id": personId },
        publisher: { "@id": personId },
      }
    : {
        ...base,
        "@type": isHome ? "ProfilePage" : "WebPage",
        name: page.title,
        [isHome ? "mainEntity" : "about"]: { "@id": personId },
      };

  const trail = [
    { name: "Home", item: home },
    ...(isArticle ? [{ name: "Writing", item: `${home}blogs/` }] : []),
    { name: shortTitle(page.title), item: url },
  ];
  const breadcrumbs = {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      ...crumb,
    })),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [person, website, content, ...(isHome ? [] : [breadcrumbs])],
  };
};
