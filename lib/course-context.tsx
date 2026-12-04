"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import { getAllLessons } from "@/data/courses";
import { htmlLessonRedirects } from "@/data/html-lesson-redirects";

interface CourseContextType {
  completedLessons: string[];
  toggleComplete: (slug: string) => void;
}

const CourseContext = createContext<CourseContextType>({
  completedLessons: [],
  toggleComplete: () => {},
});

const PROGRESS_EVENT = "learner-progress-change";
const memoryProgress = new Map<string, string>();

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(PROGRESS_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(PROGRESS_EVENT, onChange);
  };
}

function readProgress(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return memoryProgress.get(key) ?? null;
  }
}

function completedFromStorage(
  stored: string | null,
  courseSlug: string,
): string[] {
  try {
    const parsed: unknown = JSON.parse(stored ?? "[]");
    if (!Array.isArray(parsed)) return [];
    const validSlugs = new Set(
      getAllLessons(courseSlug).map((lesson) => lesson.slug),
    );
    const completed = parsed
      .filter((slug): slug is string => typeof slug === "string")
      .map((slug) =>
        courseSlug === "html" ? (htmlLessonRedirects[slug] ?? slug) : slug,
      )
      .filter((slug) => validSlugs.has(slug));
    return [...new Set(completed)];
  } catch {
    return [];
  }
}

function serverSnapshot() {
  return null;
}

export function CourseProvider({
  courseSlug,
  children,
}: {
  courseSlug: string;
  children: React.ReactNode;
}) {
  const key = `completed-${courseSlug}`;
  const getSnapshot = useCallback(() => readProgress(key), [key]);
  const stored = useSyncExternalStore(subscribe, getSnapshot, serverSnapshot);
  const completedLessons = useMemo(
    () => completedFromStorage(stored, courseSlug),
    [stored, courseSlug],
  );

  const toggleComplete = (slug: string) => {
    if (!getAllLessons(courseSlug).some((lesson) => lesson.slug === slug))
      return;
    const previous = completedFromStorage(readProgress(key), courseSlug);
    const next = previous.includes(slug)
      ? previous.filter((item) => item !== slug)
      : [...previous, slug];
    const serialized = JSON.stringify(next);
    memoryProgress.set(key, serialized);
    try {
      localStorage.setItem(key, serialized);
    } catch {
      // Keep progress usable for this session when browser storage is unavailable.
    }
    window.dispatchEvent(new Event(PROGRESS_EVENT));
  };

  return (
    <CourseContext.Provider value={{ completedLessons, toggleComplete }}>
      {children}
    </CourseContext.Provider>
  );
}

export function useCourse() {
  return useContext(CourseContext);
}
