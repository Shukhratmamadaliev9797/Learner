"use client";

import { useMemo } from "react";
import { splitLessonContent } from "@/lib/lesson-examples";
import CodeBlock from "./CodeBlock";
import { TagHtml } from "@/components/TagText";

export default function LessonProse({
  content,
  language,
  context,
}: {
  content: string;
  language: string;
  context?: string;
}) {
  const parts = useMemo(
    () => splitLessonContent(content, language),
    [content, language],
  );
  let example = 0;
  return parts.map((part, index) =>
    part.type === "html" ? (
      <TagHtml
        key={index}
        block
        className="prose"
        html={part.html}
        bare={language === "html"}
      />
    ) : (
      <CodeBlock
        key={`${index}:${part.language}:${part.code}`}
        code={part.code}
        language={part.language}
        context={part.language !== "html" ? context : undefined}
        title={`Misol ${++example}`}
      />
    ),
  );
}
