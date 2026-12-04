// Format references in authored lesson text, never the code executed by an example.
const tagNames = new Set(
  (
    "html head body title meta link style script noscript h1 h2 h3 h4 h5 h6 p br hr div span a img picture source " +
    "strong em b i u s mark del ins small sup sub pre code kbd samp blockquote q cite abbr address time " +
    "ul ol li dl dt dd table caption colgroup col thead tbody tfoot tr th td " +
    "form input label button select option optgroup textarea fieldset legend datalist " +
    "header nav main section article aside footer figure figcaption audio video track iframe " +
    "details summary dialog progress meter template canvas svg circle rect path text"
  ).split(" "),
);
const ambiguous = new Set(["title", "style", "text", "time", "source"]);
const formattingTags = new Set([
  "span",
  "strong",
  "em",
  "b",
  "i",
  "u",
  "s",
  "mark",
  "small",
  "sup",
  "sub",
  "kbd",
  "samp",
]);
const names = [...tagNames].sort((a, b) => b.length - a.length).join("|");
const bareTag = new RegExp(
  `(?<![\\w.$#@/:-])(${names})(?![\\w./-]|:[\\w-]|\\s*=)`,
  "gi",
);

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function tagReference(name: string): string {
  return `&lt;${name.toLowerCase()}&gt;`;
}

function bareReferences(text: string): string {
  return text.replace(
    bareTag,
    (word: string, _name: string, offset: number) => {
      const name = word.toLowerCase();
      // HTML is the language name; CSS/JS property paths and attributes are not tags.
      if (word === "HTML" || (word.length === 1 && word === word.toUpperCase()))
        return word;
      const nearby = text.slice(
        offset + word.length,
        offset + word.length + 32,
      );
      if (word.length === 1) {
        const list = text
          .replace(/\s+(?:ning|teglar\w*).*$/i, "")
          .trim()
          .split(/\s*(?:,|\bva\b)\s*/);
        const explicitTag = /^\s*(?:tegi|tegini|teglar|element)/i.test(nearby);
        const tagList = list.length > 1 && list.every((item) => tagNames.has(item));
        if (text.trim() !== word && !explicitTag && !tagList) return word;
      }
      if (/^\s*(?:atribut|xususiyat)/i.test(nearby)) return word;
      if (ambiguous.has(name) && !/^\s*(?:tegi|tegini|element)/i.test(nearby))
        return word;
      return `<code>${tagReference(name)}</code>`;
    },
  );
}

function textReferences(text: string, bare = true): string {
  return text
    .split(/(&lt;\/?[a-z][\s\S]*?&gt;)/gi)
    .map((part) => {
      if (/^&lt;\/?[a-z]/i.test(part)) return `<code>${part}</code>`;
      return bare ? bareReferences(part) : part;
    })
    .join("");
}

export function formatTagText(text: string, bare = true): string {
  return textReferences(escapeHtml(text), bare);
}

export function formatTagHtml(
  html: string,
  inline = true,
  bare = true,
): string {
  return html.replace(
    /<pre\b[^>]*>[\s\S]*?<\/pre>|<code\b[^>]*>[\s\S]*?<\/code>|<!--[^]*?-->|<[^>]+>|[^<]+/gi,
    (part, offset: number) => {
      if (/^<pre\b/i.test(part)) return part;
      if (/^<code\b/i.test(part)) {
        const match = part.match(/^(<code\b[^>]*>)([\s\S]*?)(<\/code>)$/i)!;
        const name = match[2].trim();
        const following = html.slice(offset + part.length);
        if (
          bare &&
          tagNames.has(name) &&
          (!ambiguous.has(name) ||
            /^\s*(?:tegi|tegini|element)/i.test(following)) &&
          !/^\s*(?:atribut|xususiyat)/i.test(following)
        ) {
          return match[1] + tagReference(name) + match[3];
        }
        return part;
      }
      if (part.startsWith("<")) {
        if (/^<!doctype\b/i.test(part))
          return `<code>${escapeHtml(part)}</code>`;
        const token = part.match(/^<(\/?)([a-z][\w-]*)\b[^>]*>$/i);
        if (token && tagNames.has(token[2].toLowerCase())) {
          const name = token[2].toLowerCase();
          const hasPartner = token[1]
            ? new RegExp(`<${name}(?:\\s[^>]*|)>`, "i").test(html)
            : new RegExp(`</${name}\\s*>`, "i").test(html);
          if (
            (inline && !formattingTags.has(name)) ||
            (!hasPartner && !(!inline && ["br", "hr"].includes(name)))
          ) {
            return `<code>${escapeHtml(part)}</code>`;
          }
        }
        return part;
      }
      return textReferences(part, bare);
    },
  );
}
