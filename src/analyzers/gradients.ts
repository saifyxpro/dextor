import type { ParsedDocument } from "../parser";
import { getClassesByRegex, sortByFrequency, extractInlineStyles } from "../parser";
import type { GradientResult } from "../types";

export function analyzeGradients(doc: ParsedDocument): GradientResult {
  const directionClasses = getClassesByRegex(doc.classMap, /^bg-gradient-to-(r|l|t|b|tr|tl|br|bl)$/);
  const directions = sortByFrequency(directionClasses);

  const combos = extractGradientCombos(doc);
  const cssGradients = extractCSSGradients(doc);

  return { directions, combos, cssGradients };
}

function extractGradientCombos(doc: ParsedDocument): string[] {
  const elements = doc.root.querySelectorAll("[class]");
  const comboMap = new Map<string, number>();

  for (const el of elements) {
    const classes = (el.getAttribute("class") ?? "").split(/\s+/);
    const fromCls = classes.find((c) => c.startsWith("from-"));
    const toCls = classes.find((c) => c.startsWith("to-"));
    const viaCls = classes.find((c) => c.startsWith("via-"));

    if (fromCls && toCls) {
      const parts = [fromCls, viaCls, toCls].filter(Boolean);
      const combo = parts.join(" ");
      comboMap.set(combo, (comboMap.get(combo) ?? 0) + 1);
    }
  }

  return Array.from(comboMap.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([combo, count]) => `${combo} (${count}×)`);
}

function extractCSSGradients(doc: ParsedDocument): string[] {
  const gradients: string[] = [];
  const combinedCSS = doc.styleBlocks.join("\n");
  const inlineStyles = extractInlineStyles(doc.root);

  const allCSS = combinedCSS + "\n" + inlineStyles.join("\n");
  const gradientPattern = /(linear-gradient|radial-gradient|conic-gradient)\([^;]+\)/g;

  let match: RegExpExecArray | null;
  const seen = new Set<string>();

  while ((match = gradientPattern.exec(allCSS)) !== null) {
    const gradient = match[0].trim();
    if (!seen.has(gradient)) {
      seen.add(gradient);
      gradients.push(gradient);
    }
  }

  return gradients.slice(0, 8);
}
