import { parse, type HTMLElement } from "node-html-parser";

export interface ParsedDocument {
  root: HTMLElement;
  classMap: Map<string, number>;
  styleBlocks: string[];
  keyframes: Map<string, string>;
  lineCount: number;
}

export function parseHTML(html: string): ParsedDocument {
  const root = parse(html, {
    comment: false,
    blockTextElements: {
      script: true,
      style: true,
      pre: true,
    },
  });

  const classMap = buildClassFrequencyMap(html);
  const styleBlocks = extractStyleBlocks(root);
  const keyframes = extractKeyframes(styleBlocks);
  const lineCount = html.split("\n").length;

  return { root, classMap, styleBlocks, keyframes, lineCount };
}

function buildClassFrequencyMap(html: string): Map<string, number> {
  const map = new Map<string, number>();
  const classPattern = /class="([^"]*)"/g;

  let match: RegExpExecArray | null;
  while ((match = classPattern.exec(html)) !== null) {
    const classValue = match[1] ?? "";
    if (!classValue.trim()) continue;

    const classes = classValue.split(/\s+/).filter(Boolean);
    for (const cls of classes) {
      map.set(cls, (map.get(cls) ?? 0) + 1);
    }
  }

  const singleQuotePattern = /class='([^']*)'/g;
  while ((match = singleQuotePattern.exec(html)) !== null) {
    const classValue = match[1] ?? "";
    if (!classValue.trim()) continue;

    const classes = classValue.split(/\s+/).filter(Boolean);
    for (const cls of classes) {
      map.set(cls, (map.get(cls) ?? 0) + 1);
    }
  }

  return map;
}

function extractStyleBlocks(root: HTMLElement): string[] {
  const styleTags = root.querySelectorAll("style");
  return styleTags.map((tag) => tag.innerHTML);
}

function extractKeyframes(styleBlocks: string[]): Map<string, string> {
  const keyframes = new Map<string, string>();
  const combined = styleBlocks.join("\n");
  const keyframeRegex = /@keyframes\s+([\w-]+)\s*\{([^}]*(?:\{[^}]*\}[^}]*)*)\}/g;

  let match: RegExpExecArray | null;
  while ((match = keyframeRegex.exec(combined)) !== null) {
    const name = match[1] ?? "";
    const body = match[2] ?? "";
    if (name && body) {
      keyframes.set(name, body.trim());
    }
  }

  return keyframes;
}

export function getClassesByPrefix(
  classMap: Map<string, number>,
  prefix: string
): Map<string, number> {
  const filtered = new Map<string, number>();

  for (const [cls, count] of classMap) {
    if (cls.startsWith(prefix)) {
      filtered.set(cls, count);
    }
  }

  return filtered;
}

export function getClassesByRegex(
  classMap: Map<string, number>,
  pattern: RegExp
): Map<string, number> {
  const filtered = new Map<string, number>();

  for (const [cls, count] of classMap) {
    if (pattern.test(cls)) {
      filtered.set(cls, count);
    }
  }

  return filtered;
}

export function sortByFrequency(
  map: Map<string, number>
): Array<{ name: string; count: number }> {
  return Array.from(map.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}

export function extractInlineStyles(root: HTMLElement): string[] {
  const styles: string[] = [];
  const elements = root.querySelectorAll("[style]");

  for (const el of elements) {
    const style = el.getAttribute("style");
    if (style) styles.push(style);
  }

  return styles;
}
