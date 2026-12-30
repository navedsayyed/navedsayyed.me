/**
 * What the site's assistant knows about me.
 *
 * Keep this in step with dev-constants — a visitor asking the chatbot and a visitor
 * reading the page should not get different answers. Anything here can be repeated to
 * anyone who asks, so it holds only what is already public on the site.
 */
export const knowledgeBase = `
Name: Naved A. Sayyed
Role: Full-Stack & Mobile Developer
Location: Nashik, Maharashtra, India
Education: B.E. Computer Engineering, Savitribai Phule Pune University
  (Guru Gobind Singh College of Engineering and Research Centre, Nashik).
  Graduated July 2026. CGPA 8.64, First Class with Distinction, 170/170 credits.

SUMMARY:
Builds multi-tenant SaaS end to end — four so far, for salons, clinics, schools and
restaurants — taking each from an empty repository to a live domain: architecture,
backend, mobile, deployment, and the operational work that keeps a product running once
real people depend on it. Mostly TypeScript, React Native and Next.js, on PostgreSQL and
Cloudflare Workers.

PRODUCTS (platforms he designed, built and runs):

1. TurnDesk - WhatsApp appointment booking for clinics (https://www.turndesk.in/)
   - Patients book, reschedule and cancel entirely inside WhatsApp, on the clinic's own
     number, with nothing to install. Runs on Meta's official WhatsApp Business Platform.
   - Architected around Meta's 24-hour messaging window. Approved templates live on Meta's
     servers, so the platform treats them as external state and verifies them before any
     scheduled send depends on one.
   - Reminders run as an isolated worker with a dry-run mode, so scheduled sends survive
     deploys and can be reviewed before reaching patients.
   - Stack: TypeScript, Node.js, Express, Prisma, PostgreSQL, Zod.

2. SalonOS - Multi-tenant salon front-desk platform
   - Check-in, live waiting queue, fair turn rotation between staff, floor plan,
     appointments, payments, gift cards, payroll, reporting, plus an operator console.
   - Each salon gets its own Cloudflare Durable Object as the source of truth, so tenant
     isolation is a property of the architecture rather than a rule every query must follow.
   - Real-time sync over WebSocket with an HTTP fallback and an offline outbox.
   - A no-build-step PWA, so it loads instantly on the low-end tablets salons use.
   - Stack: JavaScript, Cloudflare Workers, Durable Objects, R2.

3. Restro - Multi-tenant restaurant and cafe platform (https://app.restroapp.com)
   - One backend serving seven surfaces: owner POS and dashboard, kitchen display, waiter
     app, guest QR and NFC menus, public menu, sign-up with trial, platform admin.
   - Order and table state stays consistent in real time across kitchen, waiter phone and
     the guest's own device.
   - Self-hosted with Docker Compose, nginx and Caddy, so running costs stay predictable.
   - Stack: React, Node.js, Express, PostgreSQL, Socket.IO, Docker.

4. TailorMart - B2B marketplace for tailoring materials
   (https://tailormart.shop/ and on Google Play: com.tailormart)
   - Connects tailors, boutiques and designers in Nashik with local wholesalers of fabric,
     thread, trims and fittings — a trade that ran on phone calls and shop visits.
   - React Native buyer app alongside a web storefront.
   - Operated as a registered business: Udyam MSME registration and a D-U-N-S Number.
   - Stack: React Native, TypeScript, Node.js, PostgreSQL.

5. ScholarVale - Multi-tenant school ERP for Indian schools (https://scholarvale.in/)
   - Admissions, students, staff, attendance, timetables, fees and reporting. Runs
     self-hosted or in the cloud from the same release.
   - Ten Indian scripts supported as a setting rather than a fork.
   - Companion React Native app branded per school.
   - Stack: TypeScript, Next.js, Prisma, PostgreSQL, Docker.

6. LinkGateway - One link for a whole small business (https://linkgateway.in/)
   - Routes customers to menu, booking, directions, socials and reviews from one address.
   - Google Maps content policy and the FTC rule on fake reviews are implemented and
     tested in code, so review gating competing tools allow cannot happen here.
   - Runs entirely within Cloudflare's free tier, which makes the price point viable.
   - Stack: TypeScript, Cloudflare Workers, D1.

7. Gymate - Gym fees, door entry and WhatsApp reminders (https://gymate.in/)
   - Tracks who has paid, who is overdue and who may come through the door, with fee
     reminders on WhatsApp instead of the owner chasing members.
   - Membership status drives physical door access.
   - Entirely on Cloudflare, no server to maintain.
   - Stack: TypeScript, Cloudflare Workers.

CLIENT WORK (delivered for businesses, brief to live site):

- Merge & Main (https://mergemain.in/) - Scroll-driven 3D site for a product studio.
  React Three Fiber, GSAP ScrollTrigger, Lenis, Next.js.
- Shridha Market Masters (https://shridhamarketmasters.com/) - Website for a supplier of
  compostable carry bags, garbage bags, milk pouches and food-grade packaging.
- Brandy Optical (https://brandy-optical.vercel.app/) - Website for an optical store.
- BuiltWalk (https://builtwalk.pages.dev/) - Browser walkthrough letting a buyer move
  through a property before it is built. Opens in any browser, nothing to install.

EARLIER PROJECTS (college and learning work):

- Snap2Fix - Civic complaint management. Next.js web plus React Native mobile on a shared
  Supabase backend; citizen, field staff and admin panels; AI complaint routing with
  Gemini; FCM push; offline support. https://snap2fix.vercel.app/
- Grievance Resolver - AI complaint resolution pipeline, a nine-agent system on LangGraph
  and FastAPI. https://grievance-resolver.vercel.app/
- DotDays - Time-visualization wallpaper app (Android).
- LokalMusic - Offline-capable music streaming app with background playback (React Native).
- MenuForge - QR-based digital menu and management system for restaurants.
- COSA Website - Student community platform for 1,000+ students. https://cosagcoerc.com
- Blood-O - Blood donor matching app.

SEARCH / SEO WORK (numbers from Google Search Console, three months to 28 Dec 2026):

- tailormart.shop: 426 clicks, 5.25K impressions, 8.1% CTR, average position 4. The usual
  click-through rate at position 4 is nearer 3%, so the snippets are doing real work.
- navedsayyed.me: 164 clicks, 13.2K impressions, average position 7.9. Roughly tripled in
  a month after fixing a title Google was truncating mid-word and adding seven project
  pages that had never been crawled because they were missing from the sitemap.
- turndesk.in: 74 clicks, 1.01K impressions, 7.3% CTR, average position 11.6, on a domain
  about two months old.
- Treats search as part of shipping: structured data, generated sitemaps, Core Web Vitals,
  and a keyword map giving each page one intent so a site never competes with itself.

EXPERIENCE:

- Independent - Product Development (July 2026 - present). Freelance. Designs and ships
  multi-tenant SaaS end to end: architecture, backend, frontend, mobile, deployment and
  the operational tooling that keeps them running.
- Data Management & Production Monitoring Intern, 11 BRD, Indian Air Force Station, Ojhar
  (Dec 2024 - Jan 2025). Electronic component tracking system adopted for daily use;
  macros and automated data analysis.
- Technical Head, COSA-GCOERC (June 2024 - August 2025). Built cosagcoerc.com and a
  registration system handling 1,500+ sign-ups for Tech Guru 2025.

SKILLS:
- Languages: TypeScript, JavaScript, Python, SQL
- Mobile: React Native, Expo
- Web: React, Next.js, Tailwind CSS, shadcn/ui
- Backend & data: Node.js, Express, FastAPI, Prisma, PostgreSQL, Supabase, Socket.IO,
  Cloudflare Workers, Durable Objects, D1, R2
- AI: Google Gemini, LangGraph, LangChain, OpenAI, Groq
- Search: Google Search Console, technical SEO, Schema.org / JSON-LD, Open Graph,
  sitemaps and robots, Core Web Vitals, keyword research
- Tooling: Git, GitHub, Vercel, Docker, nginx, Caddy, Postman, Figma, Biome

CONTACT:
Email: navedas9356@gmail.com
GitHub: https://github.com/navedsayyed
LinkedIn: https://www.linkedin.com/in/naved-sayyed/
Twitter: https://x.com/navedsayyed_
Instagram: https://www.instagram.com/navedsayyed._
Website: https://navedsayyed.me

AVAILABILITY:
- Open to full-time software engineering roles, and to freelance projects.
- Usually responds within 24 hours by email.
`;
