import type { ParsedDocument } from "../parser";
import { sortByFrequency, getClassesByPrefix, getClassesByRegex } from "../parser";
import type { TypographyResult, FontFamilyEntry, TextScaleEntry, FontWeightEntry } from "../types";

const TEXT_SIZE_USAGE: Record<string, string> = {
  "text-xs": "Badges, timestamps, tiny text",
  "text-sm": "Labels, captions, meta text",
  "text-base": "Standard body paragraphs",
  "text-lg": "Section subheads, card titles",
  "text-xl": "Subsection titles",
  "text-2xl": "Card headings",
  "text-3xl": "Section headings (mobile)",
  "text-4xl": "Section headings (desktop)",
  "text-5xl": "Hero subheadings",
  "text-6xl": "Hero headlines",
  "text-7xl": "Oversized hero display",
  "text-8xl": "Extra large display",
  "text-9xl": "Maximum display",
};

const WEIGHT_USAGE: Record<string, string> = {
  "font-thin": "Decorative, light display",
  "font-extralight": "Light display text",
  "font-light": "Body text, descriptions",
  "font-normal": "Default body text",
  "font-medium": "Buttons, nav links",
  "font-semibold": "Section titles, emphasis",
  "font-bold": "Headlines, CTAs",
  "font-extrabold": "Hero headlines",
  "font-black": "Maximum weight display",
};

function extractGoogleFonts(doc: ParsedDocument): string[] {
  const fonts: string[] = [];
  const linkTags = doc.root.querySelectorAll('link[href*="fonts.googleapis.com"]');

  for (const link of linkTags) {
    const href = link.getAttribute("href") ?? "";
    const familyMatch = href.match(/family=([^&:]+)/g);
    if (familyMatch) {
      for (const fam of familyMatch) {
        const name = fam.replace("family=", "").replace(/\+/g, " ");
        fonts.push(name);
      }
    }
  }

  for (const style of doc.styleBlocks) {
    const importMatches = style.matchAll(/@import\s+url\(['"]*([^'")\s]+)['"]*\)/g);
    for (const match of importMatches) {
      const url = match[1] ?? "";
      if (url.includes("fonts.googleapis.com")) {
        const famMatch = url.match(/family=([^&:]+)/g);
        if (famMatch) {
          for (const fam of famMatch) {
            const name = fam.replace("family=", "").replace(/\+/g, " ");
            fonts.push(name);
          }
        }
      }
    }
  }

  return [...new Set(fonts)];
}

export function analyzeTypography(doc: ParsedDocument): TypographyResult {
  const fontFamilyClasses = getClassesByRegex(doc.classMap, /^font-(sans|serif|mono|[a-z]+-?[a-z]*)$/);
  const weightClasses = getClassesByRegex(doc.classMap, /^font-(thin|extralight|light|normal|medium|semibold|bold|extrabold|black)$/);
  const textSizeClasses = getClassesByRegex(doc.classMap, /^text-(xs|sm|base|lg|xl|[2-9]xl|\[.+\])$/);

  const familyEntries = sortByFrequency(fontFamilyClasses);
  const filteredFamilies: FontFamilyEntry[] = familyEntries
    .filter((e) => !Object.keys(WEIGHT_USAGE).includes(e.name))
    .map((e) => ({
      className: e.name,
      count: e.count,
      purpose: inferFontPurpose(e.name, e.count),
    }));

  const scaleEntries = sortByFrequency(textSizeClasses);
  const scale: TextScaleEntry[] = scaleEntries
    .filter((e) => !isArbitraryColor(e.name))
    .map((e) => ({
      className: e.name,
      count: e.count,
      typicalUse: TEXT_SIZE_USAGE[e.name] ?? inferCustomSizeUse(e.name),
    }));

  const weightEntries = sortByFrequency(weightClasses);
  const weights: FontWeightEntry[] = weightEntries.map((e) => ({
    className: e.name,
    count: e.count,
    usage: WEIGHT_USAGE[e.name] ?? "Text weight",
  }));

  const googleFonts = extractGoogleFonts(doc);

  return { families: filteredFamilies, scale, weights, googleFonts };
}

function inferFontPurpose(className: string, count: number): string {
  if (className === "font-sans") return "Default body/UI text";
  if (className === "font-serif") return "Testimonial quotes, editorial";
  if (className === "font-mono") return "Code blocks, technical text";
  return count > 10 ? "Display headings" : "Accent/specialized text";
}

function isArbitraryColor(className: string): boolean {
  return /^text-\[#[0-9a-fA-F]+\]/.test(className) ||
         /^text-\[(rgb|hsl|oklch)/.test(className);
}

function inferCustomSizeUse(className: string): string {
  const sizeMatch = className.match(/\[(\d+)px\]/);
  if (sizeMatch) {
    const px = parseInt(sizeMatch[1] ?? "0", 10);
    if (px <= 9) return "Tiny UI details";
    if (px <= 11) return "Micro labels, decorative";
    if (px >= 60) return "Oversized hero display";
    return "Custom size element";
  }
  return "Custom size element";
}
