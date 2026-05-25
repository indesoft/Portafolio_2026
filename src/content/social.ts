export const social = [
  { url: "mailto:peterblancobetancourt@gmail.com", name: "mail" },
  { url: "https://github.com/indesoft", name: "github" },
  { url: "https://www.linkedin.com/in/peter-blanco-3764318/", name: "linkedin" },
] as const satisfies { url: string; name: "mail" | "github" | "instagram" | "linkedin" | "x" }[];
