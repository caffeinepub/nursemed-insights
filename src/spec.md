# Specification

## Summary
**Goal:** Build a public nursing/medical content website with an admin-managed CMS, AdSense-ready ad placements, additional monetization pages, and essential trust/compliance pages.

**Planned changes:**
- Create public site pages: Home with navigation to Nursing, Medical Facts, Medical Experience, and Medical Business; category landing pages; article detail pages with breadcrumbs/nav.
- Implement a Motoko CMS backend for categories, articles (title, slug, cover image, excerpt, body, tags, author, timestamps, published), site settings, and contact messages; persist via stable storage.
- Add an Internet Identity–protected admin dashboard to manage categories, create/edit articles, and publish/unpublish content; edit site settings.
- Add configurable AdSense placements (e.g., header/sidebar/in-article/footer) that render only when publisher/slot IDs are configured in settings.
- Add monetization pages: Affiliate/Resources (link list + disclosure), Sponsorship/Advertise (editable copy + contact method), Donations/Support (editable copy + external links), all managed via settings.
- Add footer-linked trust/compliance pages (About, Contact, Privacy Policy, Terms of Use, Medical Disclaimer) editable in settings; Contact includes a form stored in backend plus an admin view of submissions.
- Implement basic SEO behavior: slug-based URLs, per-article document titles, meta descriptions from excerpts/snippets, and public access to published content without auth.
- Apply a cohesive medical/nursing visual theme (clean, high readability, neutral backgrounds with teal/green accents) across all core pages.
- Seed starter content: at least 8 published articles (2 per category) with headings/paragraphs and appropriate disclaimer reminders/links.
- Add and reference generated static public assets for a site logo and category icons in the header and category pages.

**User-visible outcome:** Visitors can browse categories and read published articles with SEO-friendly pages and a consistent theme, while an authenticated admin can manage content, settings, ad configuration, compliance pages, and contact submissions.
