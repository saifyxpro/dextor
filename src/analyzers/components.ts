import type { ParsedDocument } from "../parser";
import type { ComponentPattern } from "../types";
import type { HTMLElement } from "node-html-parser";

const MAX_SNIPPET_LENGTH = 500;
const MIN_CLASS_COUNT = 3;

interface PatternDetector {
  name: string;
  description: string;
  detect: (el: HTMLElement) => boolean;
}

const PATTERN_DETECTORS: PatternDetector[] = [
  {
    name: "Card Pattern",
    description: "Card with background, border, radius, and shadow",
    detect: (el) => {
      const cls = el.getAttribute("class") ?? "";
      return hasAllPatterns(cls, ["bg-", "rounded-", "border", "shadow"]) ||
             hasAllPatterns(cls, ["bg-", "rounded-", "p-"]);
    },
  },
  {
    name: "CTA Button Pattern",
    description: "Call-to-action button with background, text, rounded, padding",
    detect: (el) => {
      const tag = el.tagName?.toLowerCase();
      const cls = el.getAttribute("class") ?? "";
      return (tag === "a" || tag === "button") &&
             hasAllPatterns(cls, ["bg-", "text-", "rounded", "px-"]);
    },
  },
  {
    name: "Nav Pattern",
    description: "Navigation with positioning and backdrop blur",
    detect: (el) => {
      const tag = el.tagName?.toLowerCase();
      const cls = el.getAttribute("class") ?? "";
      return tag === "nav" && (
        cls.includes("sticky") || cls.includes("fixed") || cls.includes("backdrop")
      );
    },
  },
  {
    name: "Section Header Pattern",
    description: "Section heading with title and description",
    detect: (el) => {
      const cls = el.getAttribute("class") ?? "";
      const hasHeading = el.querySelector("h2, h3") !== null;
      const hasParagraph = el.querySelector("p") !== null;
      return hasHeading && hasParagraph && (
        cls.includes("text-center") || cls.includes("mb-") || cls.includes("max-w-")
      );
    },
  },
  {
    name: "Badge/Tag Pattern",
    description: "Inline badge with background, rounded-full, small text",
    detect: (el) => {
      const tag = el.tagName?.toLowerCase();
      const cls = el.getAttribute("class") ?? "";
      return tag === "span" &&
             cls.includes("rounded-full") &&
             (cls.includes("text-xs") || cls.includes("text-sm")) &&
             (cls.includes("bg-") || cls.includes("border"));
    },
  },
  {
    name: "Logo Strip Pattern",
    description: "Horizontal row of partner/client logos",
    detect: (el) => {
      const cls = el.getAttribute("class") ?? "";
      const imgCount = el.querySelectorAll("img").length;
      return imgCount >= 3 && (cls.includes("flex") || cls.includes("grid")) &&
             (cls.includes("grayscale") || el.innerHTML.includes("grayscale"));
    },
  },
];

function hasAllPatterns(classStr: string, patterns: string[]): boolean {
  return patterns.every((pattern) => classStr.includes(pattern));
}

function cleanSnippet(el: HTMLElement): string {
  const html = el.outerHTML;

  if (html.length <= MAX_SNIPPET_LENGTH) return html;

  const tag = el.tagName?.toLowerCase() ?? "div";
  const cls = el.getAttribute("class") ?? "";
  const otherAttrs = getRelevantAttributes(el);

  return `<${tag}\n  class="${cls}"${otherAttrs}\n>\n  <!-- content -->\n</${tag}>`;
}

function getRelevantAttributes(el: HTMLElement): string {
  const attrs: string[] = [];
  const rawAttrs = el.rawAttributes;

  for (const [key, value] of Object.entries(rawAttrs)) {
    if (key === "class") continue;
    if (["id", "href", "role", "aria-label", "data-lucide"].includes(key)) {
      attrs.push(`\n  ${key}="${value}"`);
    }
  }

  return attrs.join("");
}

export function analyzeComponents(doc: ParsedDocument): ComponentPattern[] {
  const patterns: ComponentPattern[] = [];
  const seen = new Set<string>();
  const allElements = doc.root.querySelectorAll("*");

  for (const detector of PATTERN_DETECTORS) {
    for (const el of allElements) {
      if (detector.detect(el) && !seen.has(detector.name)) {
        seen.add(detector.name);
        patterns.push({
          name: detector.name,
          html: cleanSnippet(el),
          description: detector.description,
        });
        break;
      }
    }
  }

  return patterns;
}
