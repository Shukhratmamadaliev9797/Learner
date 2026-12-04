import type { NextConfig } from "next";
import { htmlLessonRedirects } from "./data/html-lesson-redirects";

const nextConfig: NextConfig = {
  async redirects() {
    return Object.entries(htmlLessonRedirects).map(([previous, current]) => ({
      source: `/kurs/html/${previous}`,
      destination: `/kurs/html/${current}`,
      permanent: true,
    }));
  },
};

export default nextConfig;
