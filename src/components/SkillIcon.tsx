import { Blocks, Gauge, Webhook, type LucideIcon } from "lucide-react";
import {
  siAngular,
  siFirebase,
  siDocker,
  siGithubactions,
  siJest,
  siNodedotjs,
  siPaypal,
  siPostgresql,
  siReact,
  siSass,
  siStripe,
  siTypescript,
  siXero,
  type SimpleIcon,
} from "simple-icons";
import type { skills } from "../data/skills";

type SkillItem = (typeof skills)[number]["items"][number];

// Every skill needs an entry here: a brand mark where one exists, a plain icon otherwise.
const icons: Record<SkillItem, SimpleIcon | LucideIcon> = {
  "Angular & RxJS": siAngular,
  "React & Ionic": siReact,
  TypeScript: siTypescript,
  "SCSS & Tailwind CSS": siSass,
  "Node.js & NestJS": siNodedotjs,
  Firebase: siFirebase,
  "PostgreSQL & MongoDB": siPostgresql,
  "REST APIs & WebSockets": Webhook,
  Stripe: siStripe,
  "PayPal & Braintree": siPaypal,
  "Xero & QuickBooks": siXero,
  "Third-party services": Blocks,
  "Performance & architecture": Gauge,
  Jest: siJest,
  "CI/CD & GitHub Actions": siGithubactions,
  "Docker & Firebase Hosting": siDocker,
};

export function SkillIcon({ item }: { item: SkillItem }) {
  const icon = icons[item];
  if ("path" in icon) {
    return (
      <svg
        className="skill-icon"
        viewBox="0 0 24 24"
        fill={`#${icon.hex}`}
        aria-hidden="true"
      >
        <path d={icon.path} />
      </svg>
    );
  }
  const Icon = icon;
  return <Icon className="skill-icon" aria-hidden="true" />;
}
