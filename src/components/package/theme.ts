export type PackageItem = {
  id: string;
  slug: string;
  title: string;
  sub_title?: string;
  brief?: string;
  description?: string;
  image?: string;
  tag?: string[];
  product?: { title: string; text: string }[];
};

// Tailwind needs full class names, so colors are listed per slug. Unknown slugs get the neutral blue.
const THEMES: Record<string, { solid: string; soft: string; text: string; edge: string }> = {
  dyes: { solid: "bg-rose-600", soft: "bg-rose-50", text: "text-rose-700", edge: "border-l-rose-600" },
  pigments: { solid: "bg-violet-600", soft: "bg-violet-50", text: "text-violet-700", edge: "border-l-violet-600" },
  chemicals: { solid: "bg-sky-700", soft: "bg-sky-50", text: "text-sky-800", edge: "border-l-sky-700" },
  auxiliaries: { solid: "bg-amber-700", soft: "bg-amber-50", text: "text-amber-800", edge: "border-l-amber-700" },
  enzymes: { solid: "bg-emerald-700", soft: "bg-emerald-50", text: "text-emerald-800", edge: "border-l-emerald-700" },
};
export const theme = (slug: string) =>
  THEMES[slug] ?? { solid: "bg-blue", soft: "bg-tech", text: "text-blue", edge: "border-l-blue" };
