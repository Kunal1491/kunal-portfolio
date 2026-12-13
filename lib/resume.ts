import { existsSync } from "node:fs";
import path from "node:path";
import { siteConfig } from "@/data/site-config";

export interface ResumeAvailability {
  href: string;
  downloadFilename: string;
  label: string;
}

/**
 * Checks on the server whether the configured resume PDF exists inside `public/`.
 * Returns `null` when disabled or missing so no resume link or path is exposed until added.
 */
export function getResumeAvailability(): ResumeAvailability | null {
  if (!siteConfig.resume.enabled) {
    return null;
  }

  const normalizedRelativePath = siteConfig.resume.filePath.replace(/^\/+/, "");
  const absoluteFilePath = path.join(
    process.cwd(),
    "public",
    normalizedRelativePath
  );

  if (!existsSync(absoluteFilePath)) {
    return null;
  }

  return {
    href: siteConfig.resume.filePath,
    downloadFilename: siteConfig.resume.downloadFilename,
    label: siteConfig.resume.label,
  };
}
