/** Gap steps shared by the layout atoms. */
export const gaps = { sm: "gap-sm", md: "gap-md", lg: "gap-lg" } as const;
export type Gap = keyof typeof gaps;

/** Content width with the side gutters, shared by Section and Container. */
export const contentWidth =
  "mx-auto w-[min(var(--nb-width-content),calc(100%-var(--nb-space-gutter)))] sm:w-[min(var(--nb-width-content),calc(100%-var(--nb-space-gutter-wide)))]";
