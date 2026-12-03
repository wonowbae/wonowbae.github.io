interface Education {
  institution: string;
  degree: string;
  department: string;
  period: string;
  href: string;
  description?: string;
}

export const education = [
  {
    institution:
      "Korea Advanced Institute of Science and Technology (KAIST)",
    degree: "B.S. in Computer Science",
    department: "School of Computing",
    period: "2023 – Present",
    href: "https://cs.kaist.ac.kr/",
  },
] satisfies Education[];