export type SubjectColor = "indigo" | "emerald" | "amber" | "rose" | "sky" | "violet";

export const SUBJECT_COLOR_STYLES: Record<
  SubjectColor,
  {
    label: string;
    strip: string;
    badge: string;
    iconBg: string;
    ring: string;
    button: string;
  }
> = {
  indigo: {
    label: "Chàm (Indigo)",
    strip: "from-indigo-500 to-blue-500",
    badge: "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800",
    iconBg: "bg-indigo-100 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300",
    ring: "focus:ring-indigo-500",
    button: "bg-indigo-600 hover:bg-indigo-700 text-white",
  },
  emerald: {
    label: "Ngọc lục bảo",
    strip: "from-emerald-500 to-teal-500",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800",
    iconBg: "bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-300",
    ring: "focus:ring-emerald-500",
    button: "bg-emerald-600 hover:bg-emerald-700 text-white",
  },
  amber: {
    label: "Vàng hổ phách",
    strip: "from-amber-500 to-orange-500",
    badge: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800",
    iconBg: "bg-amber-100 text-amber-600 dark:bg-amber-950 dark:text-amber-300",
    ring: "focus:ring-amber-500",
    button: "bg-amber-600 hover:bg-amber-700 text-white",
  },
  rose: {
    label: "Hồng san hô",
    strip: "from-rose-500 to-pink-500",
    badge: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800",
    iconBg: "bg-rose-100 text-rose-600 dark:bg-rose-950 dark:text-rose-300",
    ring: "focus:ring-rose-500",
    button: "bg-rose-600 hover:bg-rose-700 text-white",
  },
  sky: {
    label: "Xanh da trời",
    strip: "from-sky-500 to-cyan-500",
    badge: "bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800",
    iconBg: "bg-sky-100 text-sky-600 dark:bg-sky-950 dark:text-sky-300",
    ring: "focus:ring-sky-500",
    button: "bg-sky-600 hover:bg-sky-700 text-white",
  },
  violet: {
    label: "Tím oải hương",
    strip: "from-violet-500 to-purple-500",
    badge: "bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800",
    iconBg: "bg-violet-100 text-violet-600 dark:bg-violet-950 dark:text-violet-300",
    ring: "focus:ring-violet-500",
    button: "bg-violet-600 hover:bg-violet-700 text-white",
  },
};

export function getSubjectColor(color?: string) {
  if (color && color in SUBJECT_COLOR_STYLES) {
    return SUBJECT_COLOR_STYLES[color as SubjectColor];
  }
  return SUBJECT_COLOR_STYLES.indigo;
}
