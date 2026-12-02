import { installText, llmsTxt } from "./llms";
import { copy as faqCopy } from "@/i18n/sections/faq";
import type { Locale } from "./i18n";

/**
 * Content for the WebMCP tools. Loaded on demand from the client component
 * (dynamic import inside the tool handler) so the home HTML does not carry it.
 */
export function webMcpOverview(): string {
  return llmsTxt();
}

export function webMcpInstall(): string {
  return installText();
}

export function webMcpFaq(lang: Locale): { q: string; a: string }[] {
  return faqCopy[lang].items.map(({ q, a }) => ({ q, a }));
}
