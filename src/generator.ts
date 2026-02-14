import type {
  AnalysisResult,
  ClassFrequency,
  ColorToken,
  SectionNode,
} from "./types";

const DIVIDER = "\n---\n";

export function generateMarkdown(result: AnalysisResult): string {
  const sections = [
    generateHeader(result),
    generateColorSection(result),
    generateTypographySection(result),
    generateSpacingSection(result),
    generateRadiusSection(result),
    generateGradientSection(result),
    generateShadowSection(result),
    generateAnimationSection(result),
    generateIconSection(result),
    generateSectionArchitecture(result),
    generateComponentSection(result),
    generatePrinciples(result),
  ];

  return sections.filter(Boolean).join(DIVIDER) + "\n";
}

function generateHeader(result: AnalysisResult): string {
  return [
    `# ${result.name} — Design System Reference`,
    "",
    `Extracted from \`${result.sourceFile}\` (${result.lineCount.toLocaleString()}+ lines) via CLI analysis.`,
  ].join("\n");
}

function generateColorSection(result: AnalysisResult): string {
  const lines: string[] = ["## Color Palette"];
  const { primary, neutral, accent } = result.colors;

  if (primary.length > 0) {
    const primaryHue = primary[0]?.token.replace(/-\d+$/, "") ?? "Primary";
    const hueLabel = primaryHue.charAt(0).toUpperCase() + primaryHue.slice(1);
    lines.push("", `### Primary (${hueLabel})`, "");
    lines.push(formatColorTable(primary));
  }

  if (neutral.length > 0) {
    const neutralFamily = neutral[0]?.token.replace(/-\d+$/, "") ?? "Neutral";
    const famLabel = neutralFamily.charAt(0).toUpperCase() + neutralFamily.slice(1);
    lines.push("", `### Neutral (${famLabel})`, "");
    lines.push(formatColorTable(neutral));
  }

  if (accent.length > 0) {
    lines.push("", "### Accent (Supporting)", "");
    lines.push(formatColorTable(accent.slice(0, 15)));
  }

  return lines.join("\n");
}

function formatColorTable(tokens: ColorToken[]): string {
  const rows = tokens.map(
    (t) => `| ${t.token.padEnd(12)} | \`${t.hex}\` | ${t.usage} |`
  );

  return [
    "| Token        | Hex       | Usage                            |",
    "| ------------ | --------- | -------------------------------- |",
    ...rows,
  ].join("\n");
}

function generateTypographySection(result: AnalysisResult): string {
  const { families, scale, weights, googleFonts } = result.typography;
  const lines: string[] = ["## Typography"];

  if (googleFonts.length > 0) {
    lines.push("", `**Google Fonts:** ${googleFonts.join(", ")}`, "");
  }

  if (families.length > 0) {
    lines.push("", "### Font Families (by frequency)", "");
    lines.push("| Class          | Usage Count | Purpose                     |");
    lines.push("| -------------- | ----------- | --------------------------- |");
    for (const f of families) {
      lines.push(`| \`${f.className}\` | ${f.count} | ${f.purpose} |`);
    }
  }

  if (scale.length > 0) {
    lines.push("", "### Text Scale (by frequency)", "");
    lines.push("| Class         | Count | Typical Use                   |");
    lines.push("| ------------- | ----- | ----------------------------- |");
    for (const s of scale) {
      lines.push(`| \`${s.className}\` | ${s.count} | ${s.typicalUse} |`);
    }
  }

  if (weights.length > 0) {
    lines.push("", "### Font Weights", "");
    lines.push("| Class           | Count | Usage                    |");
    lines.push("| --------------- | ----- | ------------------------ |");
    for (const w of weights) {
      lines.push(`| \`${w.className}\` | ${w.count} | ${w.usage} |`);
    }
  }

  return lines.join("\n");
}

function generateSpacingSection(result: AnalysisResult): string {
  const { gaps, padding, margins } = result.spacing;
  const lines: string[] = ["## Spacing System"];

  if (gaps.length > 0) {
    lines.push("", "### Most-Used Gaps", "");
    lines.push(formatInlineFrequency(gaps));
  }

  if (padding.length > 0) {
    lines.push("", "### Most-Used Padding", "");
    lines.push(formatInlineFrequency(padding));
  }

  if (margins.length > 0) {
    lines.push("", "### Most-Used Margins", "");
    lines.push(formatInlineFrequency(margins));
  }

  return lines.join("\n");
}

function formatInlineFrequency(entries: ClassFrequency[]): string {
  return entries
    .map((e) => `\`${e.name}\` (${e.count}×)`)
    .join(" · ");
}

function generateRadiusSection(result: AnalysisResult): string {
  if (result.radius.length === 0) return "";

  const lines: string[] = [
    "## Border Radius",
    "",
    "| Class            | Count | Usage                     |",
    "| ---------------- | ----- | ------------------------- |",
  ];

  for (const r of result.radius) {
    lines.push(`| \`${r.className}\` | ${r.count} | ${r.usage} |`);
  }

  return lines.join("\n");
}

function generateGradientSection(result: AnalysisResult): string {
  const { directions, combos, cssGradients } = result.gradients;
  const lines: string[] = ["## Gradient Patterns"];

  if (directions.length > 0) {
    lines.push("", "### Common Directions", "");
    for (const d of directions) {
      const dirLabel = d.name.replace("bg-gradient-to-", "");
      const dirMap: Record<string, string> = {
        r: "Horizontal left-to-right",
        l: "Horizontal right-to-left",
        t: "Vertical bottom-to-top",
        b: "Vertical top-to-bottom",
        tr: "Diagonal to top-right",
        tl: "Diagonal to top-left",
        br: "Diagonal to bottom-right",
        bl: "Diagonal to bottom-left",
      };
      lines.push(`- \`${d.name}\` (${d.count}×) — ${dirMap[dirLabel] ?? "Gradient direction"}`);
    }
  }

  if (combos.length > 0) {
    lines.push("", "### Recurring Gradient Combos", "", "```");
    for (const combo of combos) {
      lines.push(combo);
    }
    lines.push("```");
  }

  if (cssGradients.length > 0) {
    lines.push("", "### CSS Gradients", "", "```css");
    for (const gradient of cssGradients) {
      lines.push(gradient);
    }
    lines.push("```");
  }

  return lines.join("\n");
}

function generateShadowSection(result: AnalysisResult): string {
  const { classes, customShadows } = result.shadows;
  if (classes.length === 0 && customShadows.length === 0) return "";

  const lines: string[] = ["## Shadows"];

  if (classes.length > 0) {
    lines.push(
      "",
      "| Class        | Count | Usage                                            |",
      "| ------------ | ----- | ------------------------------------------------ |"
    );
    for (const s of classes) {
      lines.push(`| \`${s.className}\` | ${s.count} | ${s.usage} |`);
    }
  }

  if (customShadows.length > 0) {
    lines.push("", "### Custom Box Shadows", "", "```css");
    for (const shadow of customShadows) {
      lines.push(`box-shadow: ${shadow};`);
    }
    lines.push("```");
  }

  return lines.join("\n");
}

function generateAnimationSection(result: AnalysisResult): string {
  const { transitions, durations, easings, keyframes, hoverEffects, animateClasses } = result.animations;
  const lines: string[] = ["## Animations & Transitions"];

  if (transitions.length > 0) {
    lines.push(
      "",
      "### Transition Classes (by frequency)",
      "",
      "| Class                  | Count | Purpose                      |",
      "| ---------------------- | ----- | ---------------------------- |"
    );
    for (const t of transitions) {
      lines.push(`| \`${t.name}\` | ${t.count} | ${inferTransitionPurpose(t.name)} |`);
    }
  }

  if (durations.length > 0) {
    lines.push("", "### Duration Scale", "");
    lines.push(formatInlineFrequency(durations));
  }

  if (easings.length > 0) {
    lines.push("", "### Easing", "");
    lines.push(formatInlineFrequency(easings));
  }

  if (keyframes.length > 0) {
    lines.push(
      "",
      "### Custom Keyframes",
      "",
      "| Animation      | Effect                                   |",
      "| -------------- | ---------------------------------------- |"
    );
    for (const k of keyframes) {
      lines.push(`| \`${k.name}\` | ${k.effect} |`);
    }
  }

  if (animateClasses.length > 0) {
    lines.push("", "### Animate Utility Classes", "");
    for (const a of animateClasses) {
      lines.push(`- \`${a.name}\` (${a.count}×)`);
    }
  }

  if (hoverEffects.length > 0) {
    lines.push("", "### Hover Effects (most used)", "", "```");
    for (const h of hoverEffects) {
      const paddedName = h.name.padEnd(40);
      lines.push(`${paddedName} (${h.count}×)`);
    }
    lines.push("```");
  }

  return lines.join("\n");
}

function inferTransitionPurpose(cls: string): string {
  const map: Record<string, string> = {
    "transition-colors": "Color/bg smooth changes",
    "transition-all": "General all-property animate",
    "transition-transform": "Scale/translate effects",
    "transition-opacity": "Fade in/out",
    "transition-shadow": "Shadow transitions",
    "transition-none": "Disable transitions",
    "transition": "Default transition",
  };
  return map[cls] ?? "Transition utility";
}

function generateIconSection(result: AnalysisResult): string {
  const { iconifyIcons, lucideIcons, inlineSvgCount, library } = result.icons;

  if (iconifyIcons.length === 0 && lucideIcons.length === 0 && inlineSvgCount === 0) return "";

  const lines: string[] = [`## Icon System (${library})`];

  if (iconifyIcons.length > 0) {
    lines.push("", "### Iconify Icons", "");
    for (const icon of iconifyIcons.slice(0, 30)) {
      lines.push(`- \`${icon.name}\` (${icon.count}×)`);
    }
  }

  if (lucideIcons.length > 0) {
    lines.push("", "### Lucide Icons", "");
    for (const icon of lucideIcons) {
      lines.push(`- \`${icon}\``);
    }
  }

  if (inlineSvgCount > 0) {
    lines.push("", `### Inline SVGs`, "");
    lines.push(`**${inlineSvgCount} total inline SVGs** used throughout.`);
  }

  return lines.join("\n");
}

function generateSectionArchitecture(result: AnalysisResult): string {
  if (result.sections.length === 0) return "";

  const lines: string[] = ["## Section Architecture", "", "```"];
  renderSectionTree(result.sections, lines, "", true);
  lines.push("```");

  return lines.join("\n");
}

function renderSectionTree(
  nodes: SectionNode[],
  lines: string[],
  prefix: string,
  isRoot: boolean
): void {
  for (const node of nodes) {
    const idx = nodes.indexOf(node);
    const isLast = idx === nodes.length - 1;
    const connector = isRoot ? (isLast ? "└── " : "├── ") : (isLast ? "└── " : "├── ");
    const childPrefix = isRoot ? (isLast ? "    " : "│   ") : (isLast ? "    " : "│   ");

    const idStr = node.id ? ` (ID: ${node.id})` : "";
    lines.push(`${prefix}${connector}${node.tag} — ${node.label}${idStr}`);

    if (node.children.length > 0) {
      renderSectionTree(node.children, lines, prefix + childPrefix, false);
    }
  }
}

function generateComponentSection(result: AnalysisResult): string {
  if (result.components.length === 0) return "";

  const lines: string[] = ["## Component Patterns"];

  for (const comp of result.components) {
    lines.push("", `### ${comp.name}`, "", "```html");
    lines.push(comp.html);
    lines.push("```");
  }

  return lines.join("\n");
}

function generatePrinciples(result: AnalysisResult): string {
  const principles: string[] = [];
  let idx = 1;

  const { primary, neutral } = result.colors;
  const firstPrimary = primary[0];
  if (primary.length > 0 && firstPrimary) {
    const hue = firstPrimary.token.replace(/-\d+$/, "");
    const topHex = firstPrimary.hex;
    principles.push(`${idx++}. **${capitalize(hue)} as brand color** — Consistent across CTAs, accents, gradients (\`${topHex}\`)`);
  }

  const firstNeutral = neutral[0];
  if (neutral.length > 0 && firstNeutral) {
    const family = firstNeutral.token.replace(/-\d+$/, "");
    const bgCheck = neutral.find((n) => n.token.endsWith("-50") || n.token.endsWith("-100"));
    const mode = bgCheck ? "Light-mode first" : "Dark-mode first";
    principles.push(`${idx++}. **${mode}** — ${capitalize(family)} scale for backgrounds and text`);
  }

  const { families } = result.typography;
  if (families.length > 0) {
    const fontNames = families.slice(0, 2).map((f) => f.className).join(" for display, ");
    principles.push(`${idx++}. **Typography** — ${fontNames} for body`);
  }

  const { classes: shadowClasses } = result.shadows;
  if (shadowClasses.length > 0) {
    const defaultShadow = shadowClasses[0]?.className ?? "shadow-sm";
    principles.push(`${idx++}. **Subtle depth** — \`${defaultShadow}\` default, elevated on hover`);
  }

  const { keyframes } = result.animations;
  if (keyframes.length > 0) {
    const count = keyframes.length;
    principles.push(`${idx++}. **Motion as signature** — ${count} custom keyframes for personality`);
  }

  const { radius } = result;
  if (radius.length > 0) {
    const topRadius = radius[0]?.className ?? "rounded";
    principles.push(`${idx++}. **${topRadius} dominant** — Most frequent border radius (${radius[0]?.count}×)`);
  }

  const { library } = result.icons;
  if (library !== "None detected") {
    principles.push(`${idx++}. **Icon system** — ${library}`);
  }

  const hoverCount = result.animations.hoverEffects.length;
  if (hoverCount > 5) {
    principles.push(`${idx++}. **Rich hover interactions** — ${hoverCount} distinct hover effects`);
  }

  if (result.gradients.directions.length > 0) {
    principles.push(`${idx++}. **Gradient usage** — ${result.gradients.directions.length} gradient directions, ${result.gradients.combos.length} recurring combos`);
  }

  const { googleFonts } = result.typography;
  if (googleFonts.length > 0) {
    principles.push(`${idx++}. **Google Fonts** — ${googleFonts.join(", ")}`);
  }

  if (principles.length === 0) return "";

  return ["## Key Design Principles (from analysis)", "", ...principles].join("\n");
}

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
