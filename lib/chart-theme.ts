// Chart colours for project pages (palette decided with the owner: "neutral with blue highlight",
// plus a hue fallback). Used by components/project/chart-setup.ts.
//
// Rules
//  1. One series is the point, the rest is context: PF.blue for the point, PF.grey for context.
//     Use highlight(n, indexes) for bars where some bars are the point.
//  2. Several series that are all subjects (the reader must tell them apart): PF.hues in fixed order.
//     Never cycle. Fold a 6th series into "Other" (PF.grey) or split the chart.
//  3. A single-series chart uses PF.blue for every mark.
//  4. Good/bad polarity: PF.good / PF.bad, always with a sign, arrow or label next to the number.
//  5. Greys lighter than PF.grey fail 3:1 contrast on the card surface; never use them for series identity.
// The hues were checked with a colour-blind palette validator on surface #FFF9FA.

export const PF = {
  surface: "#FFF9FA",
  page: "#FBEFF1",
  text: "#232A3B",
  soft: "#555B6E",
  line: "#EBD5DA",
  blue: "#1E4E9C",
  grey: "#8A90A0",
  greyFill: "#C5C9D3",
  blueHover: "#163C7A",
  orange: "#C4521F",
  teal: "#14958A",
  violet: "#8E4FB0",
  gold: "#A8861A",
  hues: ["#1E4E9C", "#C4521F", "#14958A", "#8E4FB0", "#A8861A"] as const,
  good: "#2E7D4F",
  bad: "#B3382C",
  font: "'Hanken Grotesk', system-ui, sans-serif",
} as const

/** hex (#rrggbb) + alpha 0..1 -> #rrggbbaa */
export function withAlpha(hex: string, alpha: number): string {
  const a = Math.round(alpha * 255).toString(16).padStart(2, "0")
  return `${hex}${a}`
}

/** Bar colours: bars at `points` are the point (blue), the rest is context (grey). */
export function highlight(count: number, points: number | number[]): string[] {
  const set = Array.isArray(points) ? points : [points]
  return Array.from({ length: count }, (_, i) => (set.includes(i) ? PF.blue : PF.grey))
}
