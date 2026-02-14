import type { ParsedDocument } from "../parser";
import { getClassesByRegex, sortByFrequency } from "../parser";
import type { RadiusEntry } from "../types";

const RADIUS_USAGE: Record<string, string> = {
  "rounded-none": "No rounding, sharp edges",
  "rounded-sm": "Subtle rounding, small elements",
  "rounded": "Default subtle rounding",
  "rounded-md": "Buttons, inputs",
  "rounded-lg": "Feature cards, containers",
  "rounded-xl": "Cards, modals",
  "rounded-2xl": "Section containers",
  "rounded-3xl": "Hero cards, large panels",
  "rounded-full": "Avatars, badges, pills",
};

export function analyzeRadius(doc: ParsedDocument): RadiusEntry[] {
  const radiusClasses = getClassesByRegex(doc.classMap, /^rounded(-[a-z]+)?(-\[.+\])?$/);
  const sorted = sortByFrequency(radiusClasses);

  return sorted.map((entry) => ({
    className: entry.name,
    count: entry.count,
    usage: RADIUS_USAGE[entry.name] ?? inferCustomRadiusUsage(entry.name),
  }));
}

function inferCustomRadiusUsage(className: string): string {
  const pxMatch = className.match(/\[(\d+)px\]/);
  const remMatch = className.match(/\[(\d+)rem\]/);

  if (pxMatch) {
    const px = parseInt(pxMatch[1] ?? "0", 10);
    if (px >= 32) return "Premium cards, large pills";
    if (px >= 20) return "Medium cards";
    return "Custom component radius";
  }

  if (remMatch) {
    const rem = parseInt(remMatch[1] ?? "0", 10);
    if (rem >= 2) return "Large components";
    return "Custom radius";
  }

  return "Custom radius";
}
