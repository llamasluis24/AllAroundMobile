/** Embed JSON in a `<script type="application/ld+json">` without breaking HTML parsing. */
export function safeJsonLdStringify(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
