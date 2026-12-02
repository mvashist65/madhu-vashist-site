import type { NextConfig } from "next";

// GitHub Pages serves static files from a sub-path, so the Pages build
// (GITHUB_PAGES=true) exports static HTML under that path. Local dev and
// `next start` keep the server build with response headers.
const isPages = process.env.GITHUB_PAGES === "true";
const pagesBasePath = "/madhu-vashist-site";

const nextConfig: NextConfig = isPages
  ? {
      output: "export",
      basePath: pagesBasePath,
      trailingSlash: true,
      images: { unoptimized: true },
      devIndicators: false,
    }
  : {
      poweredByHeader: false,
      devIndicators: false,
      async headers() {
        return [
          {
            source: "/:path*",
            headers: [
              { key: "X-Content-Type-Options", value: "nosniff" },
              { key: "X-Frame-Options", value: "DENY" },
              { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
              { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
            ],
          },
        ];
      },
    };

export default nextConfig;
