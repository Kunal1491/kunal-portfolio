export interface SiteConfig {
  /**
   * Canonical base URL for SEO metadata, sitemap.xml, robots.txt, and JSON-LD.
   * Set NEXT_PUBLIC_SITE_URL in your deployment environment when your custom domain is finalized.
   */
  siteUrl: string;
  siteName: string;
  defaultTitle: string;
  defaultDescription: string;
  locale: string;
  resume: {
    /** Public URL path where the resume PDF is served. */
    filePath: string;
    /** Filename suggested to the browser when downloading. */
    downloadFilename: string;
    /** Button label shown in navigation and hero CTAs. */
    label: string;
    /**
     * When true, the resume download CTA is rendered automatically as soon as
     * `public/Kunal-Nikam-Resume.pdf` exists on disk.
     * Set to false to force-hide the button even if the file is present.
     */
    enabled: boolean;
  };
}

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://kunalnikam.dev";

export const siteConfig: SiteConfig = {
  siteUrl: rawSiteUrl.replace(/\/+$/, ""),
  siteName: "Kunal Nikam",
  defaultTitle:
    "Kunal Nikam — Senior Mobile Application Developer (React Native & Flutter)",
  defaultDescription:
    "Portfolio of Kunal Nikam, a Senior Mobile Application Developer in Nashik, India with 7+ years of experience building scalable Android and iOS apps with React Native and Flutter.",
  locale: "en_US",
  resume: {
    filePath: "/Kunal-Nikam-Resume.pdf",
    downloadFilename: "Kunal-Nikam-Resume.pdf",
    label: "Download Resume",
    enabled: true,
  },
};
