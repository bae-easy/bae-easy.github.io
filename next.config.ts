import type { NextConfig } from "next";

// GitHub Pages 배포 시에만 정적 export를 씁니다 (STATIC_EXPORT=true).
// Vercel 등 다른 곳에 배포할 때는 아무 환경변수 없이 빌드하면 됩니다.
const isPagesExport = process.env.STATIC_EXPORT === "true";
const pagesBasePath = process.env.PAGES_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  // 정적 export는 Cache Components / Partial Prefetching을 지원하지 않습니다.
  cacheComponents: !isPagesExport,
  partialPrefetching: !isPagesExport,
  ...(isPagesExport && {
    output: "export",
    basePath: pagesBasePath,
    images: { unoptimized: true },
  }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
