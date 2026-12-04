import { formatTagHtml, formatTagText } from "@/lib/inline-tags";
import styles from "./TagText.module.css";

export function TagText({
  text,
  bare = true,
}: {
  text: string;
  bare?: boolean;
}) {
  return (
    <span
      className={styles.content}
      dangerouslySetInnerHTML={{ __html: formatTagText(text, bare) }}
    />
  );
}

export function TagHtml({
  html,
  block = false,
  className = "",
  bare = true,
}: {
  html: string;
  block?: boolean;
  className?: string;
  bare?: boolean;
}) {
  const Element = block ? "div" : "span";
  return (
    <Element
      className={`${styles.content} ${className}`.trim()}
      dangerouslySetInnerHTML={{ __html: formatTagHtml(html, !block, bare) }}
    />
  );
}
