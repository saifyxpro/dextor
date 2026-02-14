import type { ParsedDocument } from "../parser";
import { getClassesByPrefix, sortByFrequency, extractInlineStyles } from "../parser";
import type { ColorPaletteResult, ColorToken } from "../types";

const TAILWIND_COLORS: Record<string, string> = {
  "slate-50": "#f8fafc", "slate-100": "#f1f5f9", "slate-200": "#e2e8f0", "slate-300": "#cbd5e1",
  "slate-400": "#94a3b8", "slate-500": "#64748b", "slate-600": "#475569", "slate-700": "#334155",
  "slate-800": "#1e293b", "slate-900": "#0f172a", "slate-950": "#020617",
  "gray-50": "#f9fafb", "gray-100": "#f3f4f6", "gray-200": "#e5e7eb", "gray-300": "#d1d5db",
  "gray-400": "#9ca3af", "gray-500": "#6b7280", "gray-600": "#4b5563", "gray-700": "#374151",
  "gray-800": "#1f2937", "gray-900": "#111827", "gray-950": "#030712",
  "neutral-50": "#fafafa", "neutral-100": "#f5f5f5", "neutral-200": "#e5e5e5", "neutral-300": "#d4d4d4",
  "neutral-400": "#a3a3a3", "neutral-500": "#737373", "neutral-600": "#525252", "neutral-700": "#404040",
  "neutral-800": "#262626", "neutral-900": "#171717", "neutral-950": "#0a0a0a",
  "zinc-50": "#fafafa", "zinc-100": "#f4f4f5", "zinc-200": "#e4e4e7", "zinc-300": "#d4d4d8",
  "zinc-400": "#a1a1aa", "zinc-500": "#71717a", "zinc-600": "#52525b", "zinc-700": "#3f3f46",
  "zinc-800": "#27272a", "zinc-900": "#18181b", "zinc-950": "#09090b",
  "stone-50": "#fafaf9", "stone-100": "#f5f5f4", "stone-200": "#e7e5e4", "stone-300": "#d6d3d1",
  "stone-400": "#a8a29e", "stone-500": "#78716c", "stone-600": "#57534e", "stone-700": "#44403c",
  "stone-800": "#292524", "stone-900": "#1c1917", "stone-950": "#0c0a09",
  "red-50": "#fef2f2", "red-100": "#fee2e2", "red-200": "#fecaca", "red-300": "#fca5a5",
  "red-400": "#f87171", "red-500": "#ef4444", "red-600": "#dc2626", "red-700": "#b91c1c",
  "red-800": "#991b1b", "red-900": "#7f1d1d",
  "orange-50": "#fff7ed", "orange-100": "#ffedd5", "orange-200": "#fed7aa", "orange-300": "#fdba74",
  "orange-400": "#fb923c", "orange-500": "#f97316", "orange-600": "#ea580c",
  "yellow-50": "#fefce8", "yellow-100": "#fef9c3", "yellow-200": "#fef08a", "yellow-300": "#fde047",
  "yellow-400": "#facc15", "yellow-500": "#eab308", "yellow-600": "#ca8a04",
  "green-50": "#f0fdf4", "green-100": "#dcfce7", "green-200": "#bbf7d0", "green-300": "#86efac",
  "green-400": "#4ade80", "green-500": "#22c55e", "green-600": "#16a34a",
  "emerald-50": "#ecfdf5", "emerald-100": "#d1fae5", "emerald-200": "#a7f3d0", "emerald-300": "#6ee7b7",
  "emerald-400": "#34d399", "emerald-500": "#10b981", "emerald-600": "#059669",
  "teal-50": "#f0fdfa", "teal-100": "#ccfbf1", "teal-200": "#99f6e4", "teal-300": "#5eead4",
  "teal-400": "#2dd4bf", "teal-500": "#14b8a6", "teal-600": "#0d9488",
  "cyan-50": "#ecfeff", "cyan-100": "#cffafe", "cyan-200": "#a5f3fc", "cyan-300": "#67e8f9",
  "cyan-400": "#22d3ee", "cyan-500": "#06b6d4", "cyan-600": "#0891b2",
  "sky-50": "#f0f9ff", "sky-100": "#e0f2fe", "sky-200": "#bae6fd", "sky-300": "#7dd3fc",
  "sky-400": "#38bdf8", "sky-500": "#0ea5e9", "sky-600": "#0284c7",
  "blue-50": "#eff6ff", "blue-100": "#dbeafe", "blue-200": "#bfdbfe", "blue-300": "#93c5fd",
  "blue-400": "#60a5fa", "blue-500": "#3b82f6", "blue-600": "#2563eb",
  "indigo-50": "#eef2ff", "indigo-100": "#e0e7ff", "indigo-200": "#c7d2fe", "indigo-300": "#a5b4fc",
  "indigo-400": "#818cf8", "indigo-500": "#6366f1", "indigo-600": "#4f46e5",
  "violet-50": "#f5f3ff", "violet-100": "#ede9fe", "violet-200": "#ddd6fe", "violet-300": "#c4b5fd",
  "violet-400": "#a78bfa", "violet-500": "#8b5cf6", "violet-600": "#7c3aed",
  "purple-50": "#faf5ff", "purple-100": "#f3e8ff", "purple-200": "#e9d5ff", "purple-300": "#d8b4fe",
  "purple-400": "#c084fc", "purple-500": "#a855f7", "purple-600": "#9333ea",
  "fuchsia-50": "#fdf4ff", "fuchsia-100": "#fae8ff", "fuchsia-200": "#f5d0fe", "fuchsia-300": "#f0abfc",
  "fuchsia-400": "#e879f9", "fuchsia-500": "#d946ef", "fuchsia-600": "#c026d3",
  "pink-50": "#fdf2f8", "pink-100": "#fce7f3", "pink-200": "#fbcfe8", "pink-300": "#f9a8d4",
  "pink-400": "#f472b6", "pink-500": "#ec4899", "pink-600": "#db2777",
  "rose-50": "#fff1f2", "rose-100": "#ffe4e6", "rose-200": "#fecdd3", "rose-300": "#fda4af",
  "rose-400": "#fb7185", "rose-500": "#f43f5e", "rose-600": "#e11d48",
};

const COLOR_PREFIXES = ["text-", "bg-", "border-", "from-", "to-", "via-", "ring-", "shadow-", "accent-", "divide-", "outline-", "decoration-", "placeholder-", "caret-", "fill-", "stroke-"];
const NEUTRAL_FAMILIES = ["slate", "gray", "neutral", "zinc", "stone"];
const VALID_COLOR_FAMILIES = new Set([
  "slate", "gray", "neutral", "zinc", "stone",
  "red", "orange", "amber", "yellow",
  "lime", "green", "emerald", "teal",
  "cyan", "sky", "blue", "indigo",
  "violet", "purple", "fuchsia", "pink", "rose",
]);

function extractColorName(cls: string): string | null {
  for (const prefix of COLOR_PREFIXES) {
    if (cls.startsWith(prefix)) {
      const rest = cls.slice(prefix.length);
      const withoutOpacity = rest.split("/")[0] ?? "";
      if (!withoutOpacity || withoutOpacity.startsWith("[")) return null;
      if (/^[a-z]+-\d+$/.test(withoutOpacity)) {
        const family = withoutOpacity.replace(/-\d+$/, "");
        if (VALID_COLOR_FAMILIES.has(family)) return withoutOpacity;
        return null;
      }
      if (withoutOpacity === "white" || withoutOpacity === "black" || withoutOpacity === "transparent") return withoutOpacity;
    }
  }
  return null;
}

function isNeutralColor(colorName: string): boolean {
  return NEUTRAL_FAMILIES.some((fam) => colorName.startsWith(fam)) || colorName === "white" || colorName === "black";
}

function detectPrimaryHue(colorCounts: Map<string, number>): string {
  const hueCounts = new Map<string, number>();

  for (const [color, count] of colorCounts) {
    if (isNeutralColor(color) || color === "white" || color === "black" || color === "transparent") continue;
    const hue = color.replace(/-\d+$/, "");
    hueCounts.set(hue, (hueCounts.get(hue) ?? 0) + count);
  }

  let maxHue = "";
  let maxCount = 0;
  for (const [hue, count] of hueCounts) {
    if (count > maxCount) {
      maxHue = hue;
      maxCount = count;
    }
  }

  return maxHue;
}

function inferUsage(cls: string, prefix: string): string {
  const usageMap: Record<string, string> = {
    "text-": "Text color",
    "bg-": "Background",
    "border-": "Borders",
    "from-": "Gradient start",
    "to-": "Gradient end",
    "via-": "Gradient midpoint",
    "ring-": "Focus rings",
    "shadow-": "Shadows",
    "divide-": "Dividers",
    "fill-": "SVG fill",
    "stroke-": "SVG stroke",
  };
  return usageMap[prefix] ?? "Color utility";
}

function collectUsageForColor(colorName: string, classMap: Map<string, number>): string {
  const usages: string[] = [];

  for (const prefix of COLOR_PREFIXES) {
    const cls = `${prefix}${colorName}`;
    const count = classMap.get(cls);
    if (count) {
      const label = inferUsage(cls, prefix);
      usages.push(`${label} (${count}×)`);
    }
  }

  return usages.join(", ") || "Color utility";
}

function totalCountForColor(colorName: string, classMap: Map<string, number>): number {
  let total = 0;

  for (const prefix of COLOR_PREFIXES) {
    const opacityPattern = new RegExp(`^${prefix.replace("-", "\\-")}${colorName.replace("-", "\\-")}(\\/\\d+)?$`);
    for (const [cls, count] of classMap) {
      if (opacityPattern.test(cls) || cls === `${prefix}${colorName}`) {
        total += count;
      }
    }
  }

  return total;
}

function extractCustomHexColors(doc: ParsedDocument): Map<string, number> {
  const hexMap = new Map<string, number>();
  const hexPattern = /\[#([0-9a-fA-F]{3,8})\]/g;

  for (const [cls, count] of doc.classMap) {
    let match: RegExpExecArray | null;
    while ((match = hexPattern.exec(cls)) !== null) {
      const hex = `#${match[1]}`;
      hexMap.set(hex, (hexMap.get(hex) ?? 0) + count);
    }
    hexPattern.lastIndex = 0;
  }

  const inlineStyles = extractInlineStyles(doc.root);
  const inlineHexPattern = /#([0-9a-fA-F]{6})\b/g;

  for (const style of inlineStyles) {
    let match: RegExpExecArray | null;
    while ((match = inlineHexPattern.exec(style)) !== null) {
      const hex = `#${match[1]}`;
      hexMap.set(hex, (hexMap.get(hex) ?? 0) + 1);
    }
    inlineHexPattern.lastIndex = 0;
  }

  return hexMap;
}

export function analyzeColors(doc: ParsedDocument): ColorPaletteResult {
  const colorCounts = new Map<string, number>();

  for (const [cls, count] of doc.classMap) {
    const colorName = extractColorName(cls);
    if (colorName) {
      colorCounts.set(colorName, (colorCounts.get(colorName) ?? 0) + count);
    }
  }

  const primaryHue = detectPrimaryHue(colorCounts);

  const primary: ColorToken[] = [];
  const neutral: ColorToken[] = [];
  const accent: ColorToken[] = [];

  for (const [colorName, count] of colorCounts) {
    if (colorName === "transparent") continue;

    const hex = TAILWIND_COLORS[colorName] ?? (colorName === "white" ? "#ffffff" : colorName === "black" ? "#000000" : "—");
    const usage = collectUsageForColor(colorName, doc.classMap);
    const totalCount = totalCountForColor(colorName, doc.classMap);
    const token: ColorToken = { token: colorName, hex, usage, count: totalCount };

    if (colorName.startsWith(primaryHue)) {
      primary.push(token);
    } else if (isNeutralColor(colorName)) {
      neutral.push(token);
    } else {
      accent.push(token);
    }
  }

  primary.sort((a, b) => b.count - a.count);
  neutral.sort((a, b) => b.count - a.count);
  accent.sort((a, b) => b.count - a.count);

  const customHex = extractCustomHexColors(doc);
  for (const [hex, count] of customHex) {
    if (count >= 2) {
      accent.push({ token: hex, hex, usage: `Custom color (${count}×)`, count });
    }
  }

  return { primary, neutral, accent };
}
