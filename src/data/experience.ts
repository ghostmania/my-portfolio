// Dates, roles and responsibilities from the supplied résumé. Entries are
// titled by the kind of product; product names appear only in the résumé.
// Newest end date first.
export const experience = [
  {
    period: "Aug 2019 – Aug 2026",
    category: "7 years",
    title: "Wedding-planning platform",
    role: "Lead Full-stack Engineer",
    description:
      "Took a German-market wedding marketplace from concept to 500+ daily users and 15,000+ service providers. Owned the Angular architecture, Firebase backend, Stripe bookings and payments, CI/CD and production support, working directly with the founder.",
  },
  {
    period: "Jan 2023 – Mar 2023",
    category: "Contract",
    title: "Home-care booking platform",
    role: "Angular Developer",
    description:
      "Fixed registration and booking bugs, improved form behavior and resolved UI issues in an Angular frontend.",
  },
  {
    period: "Aug 2019 – May 2020",
    category: "Health & fitness",
    title: "Nutrition and training platform",
    role: "Senior Full-stack Developer",
    description:
      "Led a fitness MVP from architecture to launch in six months and grew it to 10K+ active users. Built the Node.js and PostgreSQL backend, meal-plan generation, multi-currency subscriptions and gamification that raised retention by 25%.",
  },
  {
    period: "Feb 2019 – Aug 2019",
    category: "Marketplace",
    title: "Construction-supplies marketplace",
    role: "React Developer",
    description:
      "Shipped 20+ features for the marketplace's public launch, including dynamic forms and product pages, and built a shared component library.",
  },
  {
    period: "Aug 2018 – Feb 2019",
    category: "Mobile",
    title: "Cross-platform social app",
    role: "React Developer",
    description:
      "Built booking and session modules for a cross-platform Ionic app rated 4.5 stars in the App Store, and fixed critical stability bugs.",
  },
  {
    period: "Jan 2018 – Jul 2018",
    category: "Web & desktop",
    title: "Team project-management app",
    role: "Full-stack Developer",
    description:
      "Delivered the full MVP of a real-time team workspace with an Angular frontend, an Electron desktop app and a Node.js, Express and Firestore backend.",
  },
  {
    period: "Jun 2017 – Dec 2017",
    category: "Restaurant SaaS",
    title: "Restaurant cost-management platform",
    role: "Full-stack Developer",
    description:
      "Built invoice OCR, real-time D3.js cost dashboards, inventory and supplier ordering, and Xero, QuickBooks, Lightspeed and Square integrations that helped restaurants cut food costs by up to 5%.",
  },
  {
    period: "Jan 2017 – May 2017",
    category: "MEAN stack",
    title: "Plant catalogue application",
    role: "MEAN Stack Developer",
    description:
      "Migrated a legacy AngularJS application to Angular 2+ with code splitting and image optimization.",
  },
] as const;
