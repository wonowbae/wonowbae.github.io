interface Honor {
  title: string;
  organization: string;
  date: string;
  description?: string;
}

export const honors: Honor[] = [
  {
    title: "Dean's List",
    organization: "College of Engineering, KAIST",
    date: "Spring 2025",
  },

  {
    title: "Department Honors Scholarship",
    organization: "School of Computing, KAIST",
    date: "Spring 2025",
    description:
      "Awarded to the top four students in the department based on academic performance.",
  },
];