import type { ParsedDocument } from "../parser";
import type { SectionNode } from "../types";
import type { HTMLElement } from "node-html-parser";

const LANDMARK_TAGS = new Set(["nav", "main", "section", "article", "aside", "header", "footer"]);
const MAX_DEPTH = 4;

export function analyzeSections(doc: ParsedDocument): SectionNode[] {
  const body = doc.root.querySelector("body") ?? doc.root;
  return buildSectionTree(body, 0);
}

function buildSectionTree(element: HTMLElement, depth: number): SectionNode[] {
  if (depth > MAX_DEPTH) return [];

  const nodes: SectionNode[] = [];

  for (const child of element.childNodes) {
    if (!isHTMLElement(child)) continue;
    const el = child as HTMLElement;
    const tag = el.tagName?.toLowerCase();

    if (!tag || !LANDMARK_TAGS.has(tag)) continue;

    const id = el.getAttribute("id") ?? "";
    const label = inferSectionLabel(el, tag);
    const children = buildSectionTree(el, depth + 1);

    nodes.push({ tag, id, label, children });
  }

  return nodes;
}

function isHTMLElement(node: unknown): boolean {
  return (node as HTMLElement)?.tagName !== undefined;
}

function inferSectionLabel(el: HTMLElement, tag: string): string {
  const ariaLabel = el.getAttribute("aria-label");
  if (ariaLabel) return ariaLabel;

  const id = el.getAttribute("id");
  if (id) return formatId(id);

  const classAttr = el.getAttribute("class") ?? "";

  if (tag === "nav") {
    if (classAttr.includes("footer")) return "Footer navigation";
    if (classAttr.includes("sticky") || classAttr.includes("fixed")) return "Sticky navigation bar";
    return "Navigation";
  }

  if (tag === "footer") return "Footer — Links + social + copyright";

  if (tag === "main") return "Main content";

  const heading = el.querySelector("h1, h2, h3");
  if (heading) {
    const text = heading.textContent?.trim().slice(0, 60) ?? "";
    if (text) return text;
  }

  if (classAttr.includes("hero")) return "Hero section";
  if (classAttr.includes("pricing")) return "Pricing section";
  if (classAttr.includes("testimonial")) return "Testimonials";
  if (classAttr.includes("faq")) return "FAQ section";
  if (classAttr.includes("feature")) return "Features section";
  if (classAttr.includes("cta")) return "CTA section";

  return `${tag} section`;
}

function formatId(id: string): string {
  return id
    .replace(/[-_]/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}
