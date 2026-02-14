import type { ParsedDocument } from "../parser";
import type { IconResult, ClassFrequency } from "../types";

export function analyzeIcons(doc: ParsedDocument): IconResult {
  const iconifyIcons = extractIconifyIcons(doc);
  const lucideIcons = extractLucideIcons(doc);
  const inlineSvgCount = doc.root.querySelectorAll("svg").length;

  let library = "None detected";
  if (iconifyIcons.length > 0 && lucideIcons.length > 0) {
    library = "Iconify + Lucide";
  } else if (iconifyIcons.length > 0) {
    library = "Iconify";
  } else if (lucideIcons.length > 0) {
    library = "Lucide";
  } else if (inlineSvgCount > 10) {
    library = `Inline SVGs (${inlineSvgCount} total)`;
  }

  return { iconifyIcons, lucideIcons, inlineSvgCount, library };
}

function extractIconifyIcons(doc: ParsedDocument): ClassFrequency[] {
  const iconMap = new Map<string, number>();
  const iconElements = doc.root.querySelectorAll("iconify-icon");

  for (const el of iconElements) {
    const icon = el.getAttribute("icon") ?? "";
    if (icon) {
      iconMap.set(icon, (iconMap.get(icon) ?? 0) + 1);
    }
  }

  return Array.from(iconMap.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}

function extractLucideIcons(doc: ParsedDocument): string[] {
  const icons = new Set<string>();
  const lucideElements = doc.root.querySelectorAll("[data-lucide]");

  for (const el of lucideElements) {
    const icon = el.getAttribute("data-lucide");
    if (icon) icons.add(icon);
  }

  return Array.from(icons).sort();
}
