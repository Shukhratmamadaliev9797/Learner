export type ExampleLanguage = "html" | "css" | "javascript";

export type LessonContentPart =
  | { type: "html"; html: string }
  | { type: "example"; code: string; language: ExampleLanguage };

// Decode once: &amp;lt; must remain &lt; in an editable HTML example.
export function decodeExample(code: string): string {
  const entities: Record<string, string> = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: '"',
    apos: "'",
    nbsp: "\u00a0",
  };
  return code.replace(
    /&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi,
    (entity, name: string) => {
      if (name[0] !== "#") return entities[name.toLowerCase()] ?? entity;
      const number =
        name[1].toLowerCase() === "x"
          ? parseInt(name.slice(2), 16)
          : parseInt(name.slice(1), 10);
      return number > 0 && number <= 0x10ffff
        ? String.fromCodePoint(number)
        : "\ufffd";
    },
  );
}

export function exampleLanguage(
  code: string,
  fallback = "html",
): ExampleLanguage {
  if (/^\s*(?:<!|<\/?[a-z])/i.test(code)) return "html";
  if (fallback === "css") return "css";
  if (
    fallback === "javascript" ||
    fallback === "js" ||
    /(?:^|\n)\s*(?:const |let |var |window\.|document\.|console\.|function |async |await )/.test(
      code,
    )
  ) {
    return "javascript";
  }
  return "html";
}

// Course prose uses top-level pre elements; keep every explanation in its original place.
export function splitLessonContent(
  content: string,
  language = "html",
): LessonContentPart[] {
  const parts: LessonContentPart[] = [];
  const blocks = /<pre\b[^>]*>([\s\S]*?)<\/pre>/gi;
  let offset = 0;
  for (const match of content.matchAll(blocks)) {
    const index = match.index!;
    if (content.slice(offset, index).trim())
      parts.push({ type: "html", html: content.slice(offset, index) });
    const raw = match[1]
      .replace(/^\s*<code\b[^>]*>/i, "")
      .replace(/<\/code>\s*$/i, "");
    const code = decodeExample(raw.replace(/<\/?span\b[^>]*>/gi, ""));
    const explicit = match[0].match(
      /(?:language|lang)-(html|css|javascript|js)\b/i,
    )?.[1];
    parts.push({
      type: "example",
      code,
      language: exampleLanguage(code, explicit ?? language),
    });
    offset = index + match[0].length;
  }
  if (content.slice(offset).trim())
    parts.push({ type: "html", html: content.slice(offset) });
  return parts;
}

const previewBase = `<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{font:14px/1.6 system-ui,sans-serif;padding:16px;margin:0;overflow-wrap:anywhere;color:#252938;background:#fdfdff}img,video,iframe{max-width:100%}pre{white-space:pre-wrap}#learner-console{font:13px/1.6 monospace;white-space:pre-wrap;margin:0}.learner-error{color:#c03636}</style>`;

const consoleSetup = `
const output = () => {
  let el = document.getElementById('learner-console');
  if (!el) { el = document.createElement('pre'); el.id = 'learner-console'; (document.body || document.documentElement).appendChild(el); }
  return el;
};
const format = value => {
  if (typeof value === 'string') return value;
  if (value instanceof Error) return value.message;
  try { return typeof value === 'undefined' ? 'undefined' : JSON.stringify(value, null, 2) ?? String(value); }
  catch { return String(value); }
};
const print = (...values) => { output().appendChild(document.createTextNode(values.map(format).join(' ') + String.fromCharCode(10))); };
['log','info','warn','error','debug','table'].forEach(name => { console[name] = print; });
const report = error => { const el = output(); el.className = 'learner-error'; print(error && error.message || String(error)); };
window.addEventListener('error', event => { event.preventDefault(); report(event.error || event.message); });
window.addEventListener('unhandledrejection', event => { event.preventDefault(); report(event.reason); });
`;

export function buildExamplePreview(
  code: string,
  language: ExampleLanguage,
  context?: string,
): string {
  const fixtureHtml = context?.replace(
    /<script\b[^>]*>[\s\S]*?<\/script>/gi,
    "",
  );
  if (language === "css") {
    const fixture = fixtureHtml
      ? fixtureHtml
      : '<div class="container"><h1>CSS namunasi</h1><p>Matn ko‘rinishini o‘zgartiring.</p><div class="box card">Namuna</div><button class="btn">Tugma</button></div>';
    // Append the edited rules after the fixture styles so changes take precedence.
    const declarations = !code.includes("{");
    const rules = declarations
      ? `[data-learner-example-target] { ${code} }`
      : code;
    const safeCss = rules.replace(/<\/style/gi, "<\\/style");
    const sheet = `<style>${safeCss}</style>`;
    const target = declarations
      ? `<script>window.addEventListener('DOMContentLoaded', () => {
      const element = document.querySelector('.box, .card, .container, .demo, .grid, .layout') || Array.from(document.body.children).find(el => !['STYLE','SCRIPT'].includes(el.tagName)) || document.body;
      element.setAttribute('data-learner-example-target', '');
    });</script>`
      : "";
    return /<\/head>/i.test(fixture)
      ? fixture
          .replace(/<head\b[^>]*>/i, (match) => match + previewBase)
          .replace(/<\/head>/i, sheet + target + "</head>")
      : `<!DOCTYPE html><html lang="uz"><head>${previewBase}</head><body>${fixture}${sheet}${target}</body></html>`;
  }
  if (language === "javascript") {
    const serialized = JSON.stringify(code).replace(/</g, "\\u003c");
    const runner = `<script>(() => { ${consoleSetup}
try {
  const source = ${serialized};
  let asynchronous = false;
  try { new Function(source); } catch { asynchronous = true; }
  if (asynchronous) {
    const AsyncFunction = Object.getPrototypeOf(async function(){}).constructor;
    new AsyncFunction(source)().catch(report);
  } else { (0, eval)(source); }
} catch(error) { report(error); }
})();</script>`;
    if (fixtureHtml) {
      return /<\/body>/i.test(fixtureHtml)
        ? fixtureHtml.replace(/<\/body>/i, runner + "</body>")
        : `<!DOCTYPE html><html lang="uz"><head>${previewBase}</head><body>${fixtureHtml}${runner}</body></html>`;
    }
    return `<!DOCTYPE html><html lang="uz"><head>${previewBase}</head><body>${runner}</body></html>`;
  }
  // Real HTML fragments, including head-only examples, are parsed by the browser.
  const bootstrap = `<script>(() => { ${consoleSetup}
window.addEventListener('load', () => {
  if (!(document.body.innerText || '').trim() && !document.body.querySelector('img,svg,canvas,input,button,iframe,video,audio,progress,meter,select,textarea,details,hr')) {
    const message = document.createElement('p');
    message.style.cssText = 'font:13px/1.6 system-ui;color:#687083;padding:12px';
    message.textContent = document.title ? 'Sahifa sarlavhasi: ' + document.title : 'Bu kod ko‘rinadigan kontent yaratmaydi.';
    document.body.appendChild(message);
  }
});
})();</script>`;
  if (/<head\b[^>]*>/i.test(code))
    return code.replace(/<head\b[^>]*>/i, (match) => match + bootstrap);
  if (/<html\b[^>]*>/i.test(code))
    return code.replace(
      /<html\b[^>]*>/i,
      (match) => match + `<head>${bootstrap}</head>`,
    );
  const doctype = code.match(/^\s*<!doctype[^>]*>/i)?.[0] ?? "";
  return doctype + bootstrap + code.slice(doctype.length);
}
