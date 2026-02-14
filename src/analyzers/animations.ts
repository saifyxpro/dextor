import type { ParsedDocument } from "../parser";
import { getClassesByRegex, sortByFrequency } from "../parser";
import type { AnimationResult, KeyframeEntry } from "../types";

const KEYFRAME_DESCRIPTIONS: Record<string, string> = {
  "fadeInUpBlur": "Fade up + blur removal (entry animation)",
  "fadeInUp": "Fade up entry animation",
  "fadeIn": "Simple fade in",
  "slideIn": "Slide in from edge",
  "slideUp": "Slide up from below",
  "animationIn": "Fade up + blur (scroll-triggered entry)",
  "orbit-slow": "360° rotation (orbiting elements)",
  "breathe-glow": "Scale + glow pulse (AI breathing effect)",
  "flowData": "Stroke dash animation (data flow lines)",
  "shimmer-lock": "Opacity + border pulse (locked state)",
  "shimmer": "Background position sweep (loading)",
  "active-pulse": "Scale + glow pulse (active indicators)",
  "cms-shimmer": "Background position sweep (loading)",
  "ping": "Scale up + fade out (notification dot)",
  "pulse": "Opacity fade (general pulse)",
  "spin": "Continuous 360° rotation",
  "bounce": "Vertical bounce animation",
  "wiggle": "Slight rotation wiggle",
  "float": "Gentle up/down float",
};

export function analyzeAnimations(doc: ParsedDocument): AnimationResult {
  const transitions = sortByFrequency(
    getClassesByRegex(doc.classMap, /^transition(-colors|-all|-transform|-opacity|-shadow|-none)?$/)
  );

  const durations = sortByFrequency(
    getClassesByRegex(doc.classMap, /^duration-\d+$/)
  );

  const easings = sortByFrequency(
    getClassesByRegex(doc.classMap, /^ease-(in|out|in-out|linear)$/)
  );

  const hoverEffects = sortByFrequency(
    getClassesByRegex(doc.classMap, /^hover:/)
  ).slice(0, 20);

  const animateClasses = sortByFrequency(
    getClassesByRegex(doc.classMap, /^animate-/)
  );

  const keyframes = extractKeyframeDescriptions(doc);

  return { transitions, durations, easings, keyframes, hoverEffects, animateClasses };
}

function extractKeyframeDescriptions(doc: ParsedDocument): KeyframeEntry[] {
  const entries: KeyframeEntry[] = [];

  for (const [name, body] of doc.keyframes) {
    const effect = KEYFRAME_DESCRIPTIONS[name] ?? inferKeyframeEffect(name, body);
    entries.push({ name, effect });
  }

  return entries;
}

function inferKeyframeEffect(name: string, body: string): string {
  const properties = body.toLowerCase();

  const effects: string[] = [];
  if (properties.includes("opacity")) effects.push("opacity");
  if (properties.includes("transform")) effects.push("transform");
  if (properties.includes("scale")) effects.push("scale");
  if (properties.includes("translate")) effects.push("translate");
  if (properties.includes("rotate")) effects.push("rotate");
  if (properties.includes("filter") || properties.includes("blur")) effects.push("blur");
  if (properties.includes("box-shadow") || properties.includes("glow")) effects.push("glow");
  if (properties.includes("stroke")) effects.push("stroke");
  if (properties.includes("background")) effects.push("background");

  if (effects.length === 0) return `Custom animation (${name})`;
  return `${effects.join(" + ")} animation`;
}
