interface Experience {
  organization: string;
  position: string;
  period?: string;
  subtitle?: string;
  description: string[];
}

export const experiences: Experience[] = [
  {
    organization:
      "Ministry of National Defense-affiliated Unit",
    position: "Software Engineer",
    period: "Nov 2025 – Present",
    subtitle: "Mandatory Military Service",

    description: [
      "Developed and optimized data-intensive software applications.",

      "Improved frontend performance through selective state subscriptions, memoization, and virtualization.",

      "Built backend infrastructure and automated CI/CD workflows.",
    ],
  },

  {
    organization: "TOAD Corp.",
    position: "Software Engineer",

    description: [
      "Developed backend services using Django, Celery, Redis, and PostgreSQL.",

      "Designed and managed distributed worker infrastructure on AWS.",

      "Improved backend concurrency and deployment reliability.",
    ],
  },
];