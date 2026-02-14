import type { ParsedDocument } from "../parser";
import { getClassesByRegex, sortByFrequency } from "../parser";
import type { SpacingResult } from "../types";

const MAX_RESULTS = 8;

export function analyzeSpacing(doc: ParsedDocument): SpacingResult {
  const gapClasses = getClassesByRegex(doc.classMap, /^gap-[xy]?-?\d+|^gap-\[.+\]$/);
  const paddingClasses = getClassesByRegex(doc.classMap, /^p[xylrtb]?-\d+|^p[xylrtb]?-\[.+\]$/);
  const marginClasses = getClassesByRegex(doc.classMap, /^-?m[xylrtb]?-\d+|^m[xylrtb]?-auto|^m[xylrtb]?-\[.+\]$/);

  return {
    gaps: sortByFrequency(gapClasses).slice(0, MAX_RESULTS),
    padding: sortByFrequency(paddingClasses).slice(0, MAX_RESULTS),
    margins: sortByFrequency(marginClasses).slice(0, MAX_RESULTS),
  };
}
