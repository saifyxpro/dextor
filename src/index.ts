#!/usr/bin/env bun
import { readFileSync, writeFileSync, existsSync } from "fs";
import { basename, resolve, dirname } from "path";
import { mkdirSync } from "fs";
import { parseHTML } from "./parser";
import { analyzeColors } from "./analyzers/colors";
import { analyzeTypography } from "./analyzers/typography";
import { analyzeSpacing } from "./analyzers/spacing";
import { analyzeRadius } from "./analyzers/radius";
import { analyzeGradients } from "./analyzers/gradients";
import { analyzeShadows } from "./analyzers/shadows";
import { analyzeAnimations } from "./analyzers/animations";
import { analyzeIcons } from "./analyzers/icons";
import { analyzeSections } from "./analyzers/sections";
import { analyzeComponents } from "./analyzers/components";
import { generateMarkdown } from "./generator";
import type { AnalysisResult } from "./types";

const VERSION = "0.1.0";

const HELP_TEXT = `
  dextor v${VERSION} — Extract design system patterns from HTML files

  Usage:
    dextor <file> [options]

  Options:
    -o, --output <path>   Output file path (default: ./DESIGN_SYSTEM_REFERENCE.md)
    --name <name>         Project name (default: derived from filename)
    -h, --help            Show this help message
    -v, --version         Show version

  Examples:
    dextor ./landing.html
    dextor ./page.html -o ./docs/reference.md
    dextor ./page.html --name "Product Landing"
`;

interface ParsedArgs {
  file: string;
  output: string;
  name: string;
  showHelp: boolean;
  showVersion: boolean;
}

function parseArgs(args: string[]): ParsedArgs {
  let file = "";
  let output = "./DESIGN_SYSTEM_REFERENCE.md";
  let name = "";
  let showHelp = false;
  let showVersion = false;

  for (let i = 0; i < args.length; i++) {
    const arg = args[i] ?? "";
    if (!arg) continue;

    if (arg === "-o" || arg === "--output") {
      i++;
      output = args[i] ?? output;
    } else if (arg === "--name") {
      i++;
      name = args[i] ?? "";
    } else if (arg === "-h" || arg === "--help") {
      showHelp = true;
    } else if (arg === "-v" || arg === "--version") {
      showVersion = true;
    } else if (!file && !arg.startsWith("-")) {
      file = arg;
    }
  }

  return { file, output, name, showHelp, showVersion };
}

function deriveProjectName(filePath: string): string {
  const base = basename(filePath, ".html");
  return base
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function analyze(filePath: string, projectName: string): AnalysisResult {
  const absolutePath = resolve(filePath);
  const html = readFileSync(absolutePath, "utf-8");
  const sourceFile = basename(absolutePath);

  console.log(`  Parsing ${sourceFile} (${html.split("\n").length.toLocaleString()} lines)...`);
  const doc = parseHTML(html);

  console.log(`  Extracted ${doc.classMap.size.toLocaleString()} unique classes`);
  console.log(`  Found ${doc.styleBlocks.length} style blocks, ${doc.keyframes.size} keyframes`);

  console.log("  Analyzing colors...");
  const colors = analyzeColors(doc);

  console.log("  Analyzing typography...");
  const typography = analyzeTypography(doc);

  console.log("  Analyzing spacing...");
  const spacing = analyzeSpacing(doc);

  console.log("  Analyzing border radius...");
  const radius = analyzeRadius(doc);

  console.log("  Analyzing gradients...");
  const gradients = analyzeGradients(doc);

  console.log("  Analyzing shadows...");
  const shadows = analyzeShadows(doc);

  console.log("  Analyzing animations...");
  const animations = analyzeAnimations(doc);

  console.log("  Analyzing icons...");
  const icons = analyzeIcons(doc);

  console.log("  Analyzing section architecture...");
  const sections = analyzeSections(doc);

  console.log("  Analyzing component patterns...");
  const components = analyzeComponents(doc);

  return {
    name: projectName,
    sourceFile,
    lineCount: doc.lineCount,
    colors,
    typography,
    spacing,
    radius,
    gradients,
    shadows,
    animations,
    icons,
    sections,
    components,
  };
}

function main(): void {
  const args = process.argv.slice(2);
  const parsed = parseArgs(args);

  if (parsed.showVersion) {
    console.log(`dextor v${VERSION}`);
    process.exit(0);
  }

  if (parsed.showHelp || args.length === 0) {
    console.log(HELP_TEXT);
    process.exit(0);
  }

  if (!parsed.file) {
    console.error("  ✗ Error: No input file specified");
    console.log(HELP_TEXT);
    process.exit(1);
  }

  const inputPath = resolve(parsed.file);
  if (!existsSync(inputPath)) {
    console.error(`  ✗ Error: File not found → ${inputPath}`);
    process.exit(1);
  }

  const projectName = parsed.name || deriveProjectName(parsed.file);
  const outputPath = resolve(parsed.output);
  const outputDir = dirname(outputPath);

  if (!existsSync(outputDir)) {
    mkdirSync(outputDir, { recursive: true });
  }

  console.log(`\n  ┌─────────────────────────────────────┐`);
  console.log(`  │  dextor v${VERSION}                     │`);
  console.log(`  │  Design System Extractor            │`);
  console.log(`  └─────────────────────────────────────┘`);
  console.log(`  Input:  ${inputPath}`);
  console.log(`  Output: ${outputPath}\n`);

  const startTime = performance.now();
  const result = analyze(parsed.file, projectName);
  const markdown = generateMarkdown(result);
  writeFileSync(outputPath, markdown, "utf-8");
  const elapsed = ((performance.now() - startTime) / 1000).toFixed(2);

  const lineCount = markdown.split("\n").length;
  const fileSize = (Buffer.byteLength(markdown) / 1024).toFixed(1);

  console.log(`\n  ┌─────────────────────────────────────┐`);
  console.log(`  │  ✓ Done in ${elapsed}s                     │`);
  console.log(`  └─────────────────────────────────────┘`);
  console.log(`  Lines:  ${lineCount}`);
  console.log(`  Size:   ${fileSize} KB`);
  console.log(`  Output: ${outputPath}\n`);
}

main();
