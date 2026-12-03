interface SocialLink {
  label: string;
  href: string;
}

interface Profile {
  name: string;
  title: string;
  affiliation: string;
  image: string;
  bio: string[];
  researchInterests: string[];
  links: SocialLink[];
}

export const profile = {
  name: "Wonho Bae",
  title: "Software Engineer",
  affiliation: "Computer Science Undergraduate @ KAIST",
  image: "/images/profile.jpg",

  bio: [
    "I am an undergraduate student in the School of Computing at KAIST, interested in building efficient, scalable, and reliable software systems.",

    "I am currently working as a software engineer during my mandatory military service. My primary interests include operating systems, database systems, and distributed systems.",
  ],

  researchInterests: [
    "Operating Systems",
    "Database Systems",
    "Distributed Systems",
    "ML Systems",
  ],

  links: [
    {
      label: "GitHub",
      href: "",
    },
    {
      label: "LinkedIn",
      href: "",
    },
    {
      label: "Email",
      href: "",
    },
    {
      label: "CV",
      href: "",
    },
  ],
} satisfies Profile;