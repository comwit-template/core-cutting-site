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
    "서울, 경기, 인천 코어 천공과 벽체·바닥 절단, 문·창 개구부, 배관 구멍. 지름을 밀어 손바닥 옆에서 크기를 보고 그대로 견적을 물어보세요.",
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
