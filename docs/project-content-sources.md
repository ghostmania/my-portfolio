# Project content sources

**Hiding rule.** Product names are kept off the site for style reasons: Projects are titled by Outcome headline and Experience entries by kind of product. The names below identify sources for maintainers only. The Résumé is the only published place they appear. Live product links are not shown. Screenshots are unedited, so a logo may be visible inside an image; the lead screenshot of each Project is the one where it is least prominent.

Project copy, employment dates, skills and the LinkedIn link come from the owner-supplied `public/resume.pdf`, last updated and re-read on 2026-12-04. Claims the current résumé no longer makes were removed from the site. Screenshots were supplied by the owner under `public/projects/`. Public links are taken directly from the résumé; current availability has not been checked.

- Hochzeit.click: Lead Full-stack Engineer, August 2019–August 2026. Angular, TypeScript, RxJS, Firebase (Firestore, Auth, Cloud Functions on Node.js) and Stripe (payment intents, webhooks, refunds); GitHub Actions, Jest and Firebase Hosting. The résumé supplies 500+ daily active users, 15,000+ service providers, over €100K in booking value, 50+ reusable components and 4.0s → 1.5s initial load. Earlier claims (500+ transactions, 30% faster feature development, BigQuery) were dropped because the current résumé no longer states them.
- Parametric.one: React Developer, February–August 2019. Ionic, React, Laravel, PostgreSQL, Docker. 20+ features for the public launch, including dynamic forms and product pages, and a shared component library. The earlier −50% state-bug figure and two-team adoption were dropped with the old résumé.
- Pyjam: React Developer, August 2018–February 2019. Booking and session modules for a cross-platform Ionic app (4.5★ in the App Store) and critical stability fixes.
- Wild Food: MEAN Stack Developer, January–May 2017. Migration from AngularJS to Angular 2+ with code splitting and image optimization. The current résumé no longer states the 40% load-speed figure, so the site does not either.
- Hit My Macros / My Diet Meal Plan (`fitness-platform`), FoodRazor (`restaurant-costs`) and GoPingu (`team-workspace`): added from the résumé updated in December 2026, which supplies their dates, stacks, responsibilities and outcomes (10K+ users, +30% session length, +25% retention; up to 5% lower food costs, −25% shrinkage). Outcomes are résumé-reported, not independently audited.
- Heldyn: Angular Developer (contract), January–March 2023. Angular, TypeScript, RxJS, Java. Fixed registration and booking bugs, improved form behavior and resolved UI issues. The home-care homepage screenshot was supplied by the owner.

Image decisions:

- Screenshot contents were visually reviewed; descriptive `.png` filenames replace timestamps or extensionless names. Pixel contents are unchanged.
- Hochzeit vendor search is the lead screenshot; onboarding, galleries and profile editing illustrate the case study.
- Parametric homepage, Pyjam interactive streaming view (lead) and landing page, and Wild Food plant catalogue are used for their respective projects.
- Screenshots for the fitness, restaurant and team-workspace Projects were captured by Claude on 2026-12-04 at 1440 px wide: the live homepages of mydietmealplan.com, hitmymacros.com and foodrazor.com, and two frames of the GoPingu demo reel linked from the résumé. The live sites show their current design, which may differ from what Igor built.
- Wild Food's map screenshot has a visible “For development purposes only” overlay. It is retained as source material but not selected for the case study.
- Two images with customer information were moved into `reference-assets/private/`, which is ignored by Git and is outside Vite's public directory: the Hochzeit customer list and older Pyjam customer/stream screen. They are not bundled or published. Originals are preserved locally.

Do not infer Igor's authorship of every feature visible in a screenshot. Project responsibilities are based on the résumé and supplied brief.
