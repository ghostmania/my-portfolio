export interface ProjectScreenshot {
  /** Path relative to public/, without a leading slash. */
  readonly path: string;
  /** Describes the screen. Never names the product. */
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

export interface Project {
  /** Unique within the list. Never shown to visitors. */
  readonly id: string;
  /** Category tag: the kind of product, such as "B2C platform". */
  readonly category: string;
  /** Outcome headline: one sentence stating the result. Stands in for the product name. */
  readonly headline: string;
  readonly summary: string;
  readonly intro: string;
  readonly tags: readonly string[];
  /** Case study sections, in reading order. */
  readonly sections: readonly { title: string; body: string }[];
  readonly results: readonly { value: string; label: string }[];
  /** At least one. The first is the lead screenshot shown on the page. */
  readonly screenshots: readonly ProjectScreenshot[];
}

// To add a Project: put its screenshots under public/projects/, add one entry
// here, and add the Russian text to src/i18n/ru.json. Page order is list order.
// Product names appear only in the résumé: never in any text below.
//
// Responsibilities, stacks, dates and outcomes are sourced from the supplied résumé.
// See docs/project-content-sources.md for sources and unresolved details.
export const projects: readonly Project[] = [
  {
    id: "wedding-platform",
    category: "B2C platform",
    headline:
      "A wedding-planning platform taken from first concept to 500+ daily users",
    summary:
      "Seven years as the primary engineer of a wedding marketplace that connects couples with 15,000+ service providers, from the first sketch to a product used every day.",
    intro:
      "A B2C wedding marketplace for the German-speaking market. As its primary engineer for seven years, I took it from concept to production and long-term growth, working directly with the founder.",
    tags: ["Angular", "TypeScript", "RxJS", "Firebase", "Node.js", "Stripe"],
    sections: [
      {
        title: "The challenge",
        body: "Bring wedding planning, vendor discovery, bookings and payments into one application, with a frontend that could grow alongside the product.",
      },
      {
        title: "My role",
        body: "Lead Full-stack Engineer, August 2019–August 2026. I owned frontend architecture, backend integrations, payments, CI/CD and production support, and worked directly with the founder to turn business requirements into technical solutions.",
      },
      {
        title: "Solution & architecture",
        body: "I designed the Angular architecture and a library of more than 50 reusable components that kept a seven-year codebase maintainable as the feature set grew. Firebase Authentication, Firestore and Cloud Functions on Node.js handle sign-in, data and server logic.",
      },
      {
        title: "Bookings & payments",
        body: "I built the booking and payments flow on Stripe, including payment intents, webhooks and refunds, with Node.js Cloud Functions. The platform also brings together vendor search, vendor profiles, galleries and wedding-planning tools.",
      },
      {
        title: "Performance & delivery",
        body: "I cut initial page load from 4.0 seconds to 1.5 seconds by restructuring the Firestore data model, paginating queries and lazy-loading feature modules. I also built and maintained CI/CD pipelines with GitHub Actions, automated Jest tests and Firebase Hosting deployments.",
      },
      {
        title: "Results",
        body: "The platform supports 500+ daily active users and 15,000+ service providers, with over €100K in booking value.",
      },
    ],
    results: [
      { value: "500+", label: "Daily active users" },
      { value: "15,000+", label: "Service providers" },
      { value: "€100K+", label: "Booking value" },
    ],
    screenshots: [
      {
        path: "projects/wedding-platform/vendor-search.png",
        alt: "Wedding vendor search with venue cards, ratings and brochure requests",
        width: 3568,
        height: 1952,
      },
      {
        path: "projects/wedding-platform/couple-onboarding.png",
        alt: "Onboarding screen asking couples about their wedding-planning stage",
        width: 1874,
        height: 911,
      },
      {
        path: "projects/wedding-platform/vendor-galleries.png",
        alt: "Vendor photo-gallery management with publication status and wedding collections",
        width: 3588,
        height: 1964,
      },
      {
        path: "projects/wedding-platform/vendor-profile.png",
        alt: "Vendor profile editor with service pricing, experience and additional offerings",
        width: 3572,
        height: 1964,
      },
    ],
  },
  {
    id: "fitness-platform",
    category: "Health & fitness SaaS",
    headline:
      "A nutrition and training MVP launched in six months and grown to 10K+ users",
    summary:
      "End-to-end development of a fitness product that generates personalised meal plans and workouts, with subscriptions and payments in several currencies.",
    intro:
      "A pair of consumer fitness products for personalised nutrition and training. I led development from architecture to production launch and kept growing the product after release.",
    tags: ["Node.js", "PostgreSQL", "Stripe", "PayPal", "Braintree"],
    sections: [
      {
        title: "My role",
        body: "Senior Full-stack Developer, August 2019–May 2020. I led end-to-end development of the MVP, from backend architecture to production launch in six months.",
      },
      {
        title: "Solution & architecture",
        body: "I designed the backend on Node.js and PostgreSQL to support personalised nutrition and training plans, and built an algorithm that generates meal plans and training sets from body measurements, dietary preferences and allergies.",
      },
      {
        title: "Key features",
        body: "A recipe builder that calculates calories, macros and micronutrients and suggests ingredient substitutions; auto-generated grocery lists from weekly meal plans; a drag-and-drop scheduler for meals and workouts; and training sessions with video animations, audio guidance and progress tracking.",
      },
      {
        title: "Payments",
        body: "I integrated Stripe, PayPal and Braintree with multi-currency subscriptions, coupons and tax rules based on the card's country, plus an admin panel for course management and online course purchases with trainer selection.",
      },
      {
        title: "Results",
        body: "The product reached 10K+ active users. UX improvements increased average session duration by 30%, and a gamification system with badges, streaks and leaderboards raised retention by 25%.",
      },
    ],
    results: [
      { value: "10K+", label: "Active users" },
      { value: "6 months", label: "From architecture to launch" },
      { value: "+25%", label: "User retention" },
    ],
    screenshots: [
      {
        path: "projects/fitness-platform/meal-planner.png",
        alt: "Diet-planner homepage with a daily meal plan, macro breakdown and calorie sliders",
        width: 1440,
        height: 900,
      },
      {
        path: "projects/fitness-platform/macro-landing.png",
        alt: "Fitness app landing page offering macro targets, meal plans and workout plans",
        width: 1440,
        height: 900,
      },
    ],
  },
  {
    id: "restaurant-costs",
    category: "B2B SaaS",
    headline: "Invoice automation that cut restaurant food costs by up to 5%",
    summary:
      "Full-stack work on a cloud platform for restaurants: invoice OCR, real-time cost dashboards, inventory, supplier ordering and accounting integrations.",
    intro:
      "A cloud-based invoice management, food-cost tracking and purchase-order platform for restaurants, cafés and bars. I worked across the Angular frontend and the Node.js backend.",
    tags: ["Angular", "TypeScript", "Node.js", "Express", "Firestore", "D3.js"],
    sections: [
      {
        title: "My role",
        body: "Full-stack Developer, June–December 2017. I built AI-assisted invoice automation with an Angular and TypeScript frontend and a Node.js and Express backend on Firebase Firestore.",
      },
      {
        title: "Invoice automation",
        body: "I built an OCR engine that turns invoice photos and emails into structured data, with line-item extraction and supplier cataloguing, and a price-change detection engine that compares invoices against contracts and history and sends instant alerts.",
      },
      {
        title: "Dashboards & inventory",
        body: "I created real-time cost-of-goods dashboards with D3.js charts for supplier trends, price alerts and waste analysis, a mobile-first inventory module for stock takes and variance tracking, and a recipe and menu cost calculator across multiple outlets.",
      },
      {
        title: "Ordering & integrations",
        body: "I designed supplier ordering with approval workflows, WhatsApp and email integration and purchase orders generated from parsed invoices, and integrated Xero, QuickBooks, Lightspeed and Square for financial sync and sales data import.",
      },
      {
        title: "Results",
        body: "The dashboards helped restaurants cut food costs by up to 5%, and the inventory module reduced shrinkage by 25%.",
      },
    ],
    results: [
      { value: "Up to 5%", label: "Lower food costs" },
      { value: "−25%", label: "Inventory shrinkage" },
      { value: "4", label: "Accounting and POS integrations" },
    ],
    screenshots: [
      {
        path: "projects/restaurant-costs/food-cost-home.png",
        alt: "Restaurant cost-management homepage with a parsed invoice and live ingredient price changes",
        width: 1440,
        height: 900,
      },
    ],
  },
  {
    id: "construction-marketplace",
    category: "B2B marketplace",
    headline:
      "A construction-supplies marketplace launched on a shared component library",
    summary:
      "React frontend work for a marketplace selling construction materials: features for the public launch, dynamic forms, product pages and a shared component library.",
    intro:
      "A public-facing marketplace for purchasing construction materials. I worked on the React frontend, shipping features for the public launch.",
    tags: ["React", "Ionic", "Laravel", "PostgreSQL", "Docker"],
    sections: [
      {
        title: "The challenge",
        body: "Deliver a consistent marketplace interface for the public launch, with forms and product pages that could be reused across the catalogue.",
      },
      {
        title: "My role",
        body: "React Developer, February–August 2019. I shipped more than 20 features for the marketplace's public launch, including dynamic forms and product pages.",
      },
      {
        title: "Implementation",
        body: "I built a shared component library, so that forms, product pages and other screens were assembled from the same building blocks.",
      },
      {
        title: "Project stack",
        body: "React and Ionic on the frontend, with Laravel, PostgreSQL and Docker in the broader project stack. My role focused on frontend delivery and reusable components.",
      },
    ],
    results: [{ value: "20+", label: "Features shipped for launch" }],
    screenshots: [
      {
        path: "projects/construction-marketplace/marketplace-home.png",
        alt: "Construction-materials marketplace homepage with product search and categories",
        width: 1557,
        height: 581,
      },
    ],
  },
  {
    id: "social-app",
    category: "Mobile social app",
    headline:
      "Booking and session modules for a cross-platform app rated 4.5 stars",
    summary:
      "React and Ionic work on a cross-platform social streaming app: booking and session modules, and fixes for critical stability bugs.",
    intro:
      "A cross-platform social application built with Ionic. My work focused on new booking and session modules and on keeping the app stable.",
    tags: ["React", "Ionic", "Laravel", "PostgreSQL", "Docker"],
    sections: [
      {
        title: "My role",
        body: "React Developer, August 2018–February 2019. I built booking and session modules for the cross-platform Ionic app.",
      },
      {
        title: "Stability",
        body: "I tracked down and fixed critical stability bugs, so that existing features kept working as the product evolved.",
      },
      {
        title: "Results",
        body: "The app holds a 4.5-star rating in the App Store.",
      },
      {
        title: "Project stack",
        body: "React and Ionic for the mobile UI, with Laravel, PostgreSQL and Docker in the broader project stack.",
      },
    ],
    results: [{ value: "4.5★", label: "App Store rating" }],
    screenshots: [
      {
        path: "projects/social-app/interactive-stream.png",
        alt: "Mobile streaming interface with directional controls and an onboarding hint",
        width: 816,
        height: 1042,
      },
      {
        path: "projects/social-app/social-app-home.png",
        alt: "Social-app landing page introducing live streams and mobile apps",
        width: 2848,
        height: 1578,
      },
    ],
  },
  {
    id: "team-workspace",
    category: "B2B productivity app",
    headline:
      "A real-time team workspace delivered for web, desktop and mobile",
    summary:
      "A full MVP of a project-management tool for busy teams, with one Angular codebase running in the browser and as an Electron desktop app.",
    intro:
      "A B2B project-management application, similar to Trello, for organising teams in intensive workplaces. I built the full MVP across frontend, desktop and backend.",
    tags: ["Angular", "Electron", "Node.js", "Express", "Firestore", "SQL"],
    sections: [
      {
        title: "My role",
        body: "Full-stack Developer, January–July 2018. I delivered the full MVP with real-time collaboration features.",
      },
      {
        title: "Frontend & desktop",
        body: "I built a responsive Angular frontend with Bootstrap and Tailwind, optimised delivery with Webpack, and packaged the app with Electron for a native desktop experience.",
      },
      {
        title: "Backend",
        body: "I implemented the backend with Node.js, Express, Firebase Firestore and SQL, deployed to Firebase.",
      },
      {
        title: "Key features",
        body: "Projects and task boards, quick tasks, statuses and filters, team roles and access management, comments and attachments, and a dashboard tracking overdue, pending and completed work.",
      },
    ],
    results: [{ value: "3", label: "Platforms: web, desktop, mobile" }],
    screenshots: [
      {
        path: "projects/team-workspace/workspace-overview.png",
        alt: "Project-management interface with a task dashboard, team profile and task filters",
        width: 1440,
        height: 810,
      },
      {
        path: "projects/team-workspace/task-board.png",
        alt: "Task lists, sign-in screen and task creation controls of a team workspace",
        width: 1440,
        height: 810,
      },
    ],
  },
  {
    id: "plant-catalogue",
    category: "Community app",
    headline: "A legacy plant-discovery app migrated to modern Angular",
    summary:
      "Frontend modernization for a community plant-discovery application: a migration from AngularJS to Angular 2+, with code splitting and optimized images.",
    intro:
      "A MEAN-stack application for discovering plants and sharing local information. I worked on modernizing the frontend and improving loading performance.",
    tags: ["AngularJS", "Angular", "MongoDB", "Express", "Node.js"],
    sections: [
      {
        title: "My role",
        body: "MEAN Stack Developer, January–May 2017. I modernized the legacy AngularJS application.",
      },
      {
        title: "Modernization",
        body: "I migrated the legacy AngularJS frontend to Angular 2+ and updated the codebase along the way.",
      },
      {
        title: "Performance",
        body: "I introduced code splitting and optimized images, so the application loads faster.",
      },
    ],
    results: [],
    screenshots: [
      {
        path: "projects/plant-catalogue/plant-catalog.png",
        alt: "Plant catalogue with browsing cards and a detailed African Olive plant profile",
        width: 1936,
        height: 954,
      },
    ],
  },
  {
    id: "home-care",
    category: "Healthcare",
    headline: "Smoother registration and booking for a home-care service",
    summary:
      "A short Angular contract fixing registration and booking bugs and improving forms on a home-care platform.",
    intro:
      "A web platform for booking home-care services. I joined on a short contract to fix issues in the Angular frontend.",
    tags: ["Angular", "TypeScript", "RxJS", "Java"],
    sections: [
      {
        title: "My role",
        body: "Angular Developer (contract), January–March 2023.",
      },
      {
        title: "The work",
        body: "I fixed registration and booking bugs, improved form behavior and resolved UI issues.",
      },
    ],
    results: [],
    screenshots: [
      {
        path: "projects/home-care/home-care-homepage.png",
        alt: "Home-care services homepage with a caregiver and an older woman",
        width: 2814,
        height: 1958,
      },
    ],
  },
];
