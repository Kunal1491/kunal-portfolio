# Kunal Nikam — Developer Portfolio

Production-quality personal developer portfolio for **Kunal Nikam**, Senior Mobile Application Developer (React Native & Flutter), built with Next.js App Router, TypeScript, Tailwind CSS, and Lucide React icons.

## Project Structure

```text
app/
  layout.tsx                  # Root layout, fonts, global SEO metadata, JSON-LD
  page.tsx                    # Single-page portfolio entry point
  globals.css                 # Theme tokens, smooth scrolling, reduced-motion rules
  icon.tsx                    # Generated app favicon
  opengraph-image.tsx         # Generated Open Graph social card (1200x630)
  robots.ts                   # Dynamic robots.txt route
  sitemap.ts                  # Dynamic sitemap.xml route
  not-found.tsx               # Branded 404 page
components/
  layout/                     # Sticky Navbar, Footer, BackToTopButton, CopyrightYear
  sections/                   # Hero, About, Skills, Experience, Education, Contact
  seo/                        # JSON-LD Person & WebSite structured data
  ui/                         # SectionHeading, Reveal, ResumeButton, and device showcase
data/
  portfolio.ts                # Centralized personal info, skills, experience, education
  site-config.ts              # Configurable canonical URL, SEO defaults, and resume settings
lib/
  resume.ts                   # Server-side check for public/Kunal-Nikam-Resume.pdf
public/
  images/                     # Place personal/visual images here if needed later
```

## Getting Started

Install dependencies (if not already installed) and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization Before Deployment

### 1. Add Your Resume PDF
Place your resume PDF at:

```text
public/Kunal-Nikam-Resume.pdf
```

The **Download Resume** buttons in the navigation bar, hero section, and contact card automatically appear once `public/Kunal-Nikam-Resume.pdf` exists on disk, and remain gracefully hidden until then. You can also toggle `resume.enabled` in `data/site-config.ts`.

### 2. Add Your Email & GitHub URL
Edit `data/portfolio.ts` under `contact`:

```ts
contact: {
  heading: "Let's Build Something Meaningful.",
  supportingText: "...",
  linkedinUrl: "https://www.linkedin.com/in/kunal-nikam-bbab8739/",
  email: "your-email@example.com",
  githubUrl: "https://github.com/your-username",
}
```

Empty strings are intentionally omitted from the UI so visitors never see broken or placeholder links.

### 3. Configure Your Production Domain (SEO)
Set the `NEXT_PUBLIC_SITE_URL` environment variable in your hosting provider (or `.env.local` for local production testing):

```bash
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

This updates:
- Canonical URLs and `metadataBase`
- Open Graph & Twitter card URLs
- `robots.txt` (`Host` and `Sitemap`)
- `sitemap.xml` URLs
- `Person` and `WebSite` JSON-LD structured data

## Verification & Production Build

```bash
npm run lint
npm run build
npm run start
```
