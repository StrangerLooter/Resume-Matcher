/**
 * Zero-dependency strict allowlist HTML sanitizer.
 *
 * Replaces `isomorphic-dompurify` because jsdom crashes on Vercel's Node 26
 * serverless runtime with `ERR_REQUIRE_ESM` (`@exodus/bytes/encoding-lite.js`),
 * which caused `/print/resumes/[id]` to return HTTP 500 and broke PDF export.
 *
 * Only allows: <strong>, <em>, <u>, <a> with safe href/target/rel attributes.
 */

const ALLOWED_TAGS = new Set(['strong', 'em', 'u', 'a']);
const SAFE_TARGETS = new Set(['_blank', '_self']);
const DANGEROUS_BLOCKS = /<(script|style|iframe|object|embed|noscript)\b[^>]*>[\s\S]*?<\/\1\s*>/gi;
const HTML_COMMENTS = /<!--[\s\S]*?-->/g;
const TAG_PATTERN = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)\b([^>]*)>/g;
const ATTR_PATTERN = /([a-zA-Z_:][a-zA-Z0-9_.:-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;

function decodeNumericAndNamedEntities(input: string): string {
  return input
    .replace(/&#x([0-9a-fA-F]+);?/g, (_, hex: string) =>
      String.fromCodePoint(Number.parseInt(hex, 16))
    )
    .replace(/&#([0-9]+);?/g, (_, dec: string) =>
      String.fromCodePoint(Number.parseInt(dec, 10))
    )
    .replace(/&colon;/gi, ':')
    .replace(/&tab;/gi, '')
    .replace(/&newline;/gi, '')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>');
}

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function sanitizeHref(raw: string): string | null {
  const decoded = decodeNumericAndNamedEntities(raw).trim();
  if (!decoded) return null;
  // Strip ASCII control characters and whitespace before scheme check.
  // oxlint-disable-next-line no-control-regex
  const compact = decoded.replace(/[\u0000-\u0020\u007f]+/g, '');
  if (compact.startsWith('#') || (compact.startsWith('/') && !compact.startsWith('//'))) {
    return decoded;
  }
  const schemeMatch = /^([a-zA-Z][a-zA-Z0-9+.-]*):/.exec(compact);
  if (!schemeMatch) {
    // Reject protocol-relative or ambiguous values like "//evil.com"
    if (compact.startsWith('//')) return null;
    return decoded;
  }
  const scheme = schemeMatch[1].toLowerCase();
  if (scheme === 'http' || scheme === 'https' || scheme === 'mailto' || scheme === 'tel') {
    return decoded;
  }
  return null;
}

function sanitizeAnchorAttrs(rawAttrs: string): string {
  let href: string | null = null;
  let target: string | null = null;
  let rel: string | null = null;

  ATTR_PATTERN.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = ATTR_PATTERN.exec(rawAttrs)) !== null) {
    const name = match[1].toLowerCase();
    const rawValue = match[2] ?? match[3] ?? match[4] ?? '';
    if (name === 'href') {
      href = sanitizeHref(rawValue);
    } else if (name === 'target') {
      const candidate = rawValue.trim().toLowerCase();
      if (SAFE_TARGETS.has(candidate)) target = candidate;
    } else if (name === 'rel') {
      const tokens = rawValue
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .filter((t) => /^[a-z-]+$/.test(t));
      if (tokens.length > 0) rel = tokens.join(' ');
    }
  }

  const parts: string[] = [];
  if (href !== null) parts.push(`href="${escapeAttr(href)}"`);
  if (target !== null) parts.push(`target="${target}"`);
  if (rel !== null) parts.push(`rel="${escapeAttr(rel)}"`);
  return parts.length > 0 ? ` ${parts.join(' ')}` : '';
}

/**
 * Sanitizes HTML content with a strict allowlist.
 * Only allows bold, italic, underline, and link formatting.
 *
 * @param dirty - The unsanitized HTML string
 * @returns Sanitized HTML string safe for rendering
 */
export function sanitizeHtml(dirty: string): string {
  if (!dirty) return '';

  const withoutDangerous = dirty.replace(HTML_COMMENTS, '').replace(DANGEROUS_BLOCKS, '');

  const stack: string[] = [];
  let result = '';
  let lastIndex = 0;

  TAG_PATTERN.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = TAG_PATTERN.exec(withoutDangerous)) !== null) {
    // Preserve plain text before this tag, escaping stray '<'
    const textChunk = withoutDangerous.slice(lastIndex, match.index);
    result += textChunk.replace(/</g, '&lt;');
    lastIndex = TAG_PATTERN.lastIndex;

    const isClosing = match[1] === '/';
    const tag = match[2].toLowerCase();
    const rawAttrs = match[3] ?? '';

    if (!ALLOWED_TAGS.has(tag)) {
      continue;
    }

    if (isClosing) {
      const openIdx = stack.lastIndexOf(tag);
      if (openIdx !== -1) {
        // Close any unclosed nested tags cleanly in LIFO order.
        while (stack.length > openIdx) {
          const popped = stack.pop()!;
          result += `</${popped}>`;
        }
      }
      continue;
    }

    if (tag === 'a') {
      result += `<a${sanitizeAnchorAttrs(rawAttrs)}>`;
    } else {
      result += `<${tag}>`;
    }
    stack.push(tag);
  }

  result += withoutDangerous.slice(lastIndex).replace(/</g, '&lt;');

  while (stack.length > 0) {
    result += `</${stack.pop()!}>`;
  }

  return result;
}
