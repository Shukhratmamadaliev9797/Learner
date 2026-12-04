"use client";

import { useEffect, useMemo, useState } from "react";
import styles from "./CodeBlock.module.css";
import { buildExamplePreview, exampleLanguage } from "@/lib/lesson-examples";

interface Props {
  code: string;
  language?: string;
  title?: string;
  context?: string;
}

export default function CodeBlock({
  code: initialCode,
  language = "html",
  title,
  context,
}: Props) {
  const [code, setCode] = useState(initialCode);
  const [preview, setPreview] = useState(initialCode);
  const mode = exampleLanguage(initialCode, language);
  const document = useMemo(
    () => buildExamplePreview(preview, mode, context),
    [preview, mode, context],
  );
  const height = Math.min(
    400,
    Math.max(180, initialCode.split("\n").length * 22 + 40),
  );
  const label = title ?? "Kod namunasi";

  useEffect(() => {
    const timer = setTimeout(() => setPreview(code), 350);
    return () => clearTimeout(timer);
  }, [code]);

  return (
    <section className={styles.root} aria-label={label}>
      <div
        className={styles.panels}
        style={{ "--example-height": `${height}px` } as React.CSSProperties}
      >
        <div className={`${styles.pane} ${styles.code}`}>
          <div className={styles.paneLabel}>
            <span>Kod</span>
            <span>
              {mode === "javascript" ? "JavaScript" : mode.toUpperCase()}
            </span>
          </div>
          <textarea
            aria-label={`${label}: tahrirlanadigan kod`}
            value={code}
            onChange={(event) => setCode(event.target.value)}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            autoComplete="off"
            wrap="off"
          />
        </div>
        <div className={`${styles.pane} ${styles.result}`}>
          <div className={styles.paneLabel}>
            <span>Natija</span>
            <span>Avtomatik yangilanadi</span>
          </div>
          <iframe
            title={`${label}: natija`}
            srcDoc={document}
            sandbox="allow-scripts"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </section>
  );
}
