import type { ParsedDocument } from "../parser";
import { getClassesByRegex, sortByFrequency, extractInlineStyles } from "../parser";
import type { ShadowResult, ShadowEntry } from "../types";

const SHADOW_USAGE: Record<string, string> = {
  "shadow-sm": "Cards, inputs, subtle depth",
  "shadow": "Default shadow",
  "shadow-md": "Moderate elevation",
  "shadow-lg": "Elevated cards, modals",
  "shadow-xl": "Feature cards, elevated",
  "shadow-2xl": "Hero mockup, premium cards",
  "shadow-inner": "Inset depth (inputs)",
  "shadow-none": "Shadow removal",
};

export function analyzeShadows(doc: ParsedDocument): ShadowResult {
  const shadowClasses = getClassesByRegex(doc.classMap, /^shadow(-sm|-md|-lg|-xl|-2xl|-inner|-none)?$/);
  const sorted = sortByFrequency(shadowClasses);

  const classes: ShadowEntry[] = sorted.map((e) => ({
    className: e.name,
    count: e.count,
    usage: SHADOW_USAGE[e.name] ?? "Shadow utility",
  }));

  const customShadowClasses = getClassesByRegex(doc.classMap, /^shadow-\[.+\]$/);
  for (const [cls, count] of customShadowClasses) {
    if (cls && count) {
      classes.push({ className: cls, count, usage: "Custom shadow" });
    }
  }

  const customShadows = extractCustomBoxShadows(doc);

  return { classes, customShadows };
}

function extractCustomBoxShadows(doc: ParsedDocument): string[] {
  const shadows: string[] = [];
  const seen = new Set<string>();
  const inlineStyles = extractInlineStyles(doc.root);
  const combined = doc.styleBlocks.join("\n") + "\n" + inlineStyles.join(";");
  const shadowPattern = /box-shadow:\s*([^;]+)/g;

  let match: RegExpExecArray | null;
  while ((match = shadowPattern.exec(combined)) !== null) {
    const shadow = (match[1] ?? "").trim();
    if (shadow && !seen.has(shadow)) {
      seen.add(shadow);
      shadows.push(shadow);
    }
  }

  return shadows.slice(0, 6);
}
