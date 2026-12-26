/**
 * Shared site SEO configuration (single source of truth).
 *
 * Changing these values updates global metadata, OG, Twitter, and JSON-LD.
 * Use buildMetadata({ ... }) for individual page overrides.
 */
export const siteConfig = {
  /** Site/service name used by the title template, siteName, and JSON-LD. */
  name: "ROUNDCUT",
  /** Default title. */
  title: "ROUNDCUT | 코어 천공 · 콘크리트 절단",
  /** Default description for search results and OG. */
  description:
    "서울·경기·인천에서 콘크리트 코어 천공과 벽체·바닥 절단을 시공합니다. 배관 구멍 지름을 비교하고 현장 위치와 작업 치수를 담아 견적을 문의할 수 있습니다.",
  /** OG image path: public/og.png (recommended: 1200×630). */
  ogImage: "/og.png",
  /** Content language/region (e.g. ko_KR, en_US). */
  locale: "ko_KR",
  /** <html lang> value (e.g. ko, en). */
  lang: "ko",
  /** Twitter handle, including @. Leave empty when unavailable. */
  twitterHandle: "",
} as const;

export type SiteConfig = typeof siteConfig;
