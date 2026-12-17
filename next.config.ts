import type { NextConfig } from "next";

if (!process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID) {
  console.warn(
    "[portfolio] NEXT_PUBLIC_FORMSPREE_FORM_ID is not set: the contact form will render the direct-email fallback. Set it before building for production (see .env.example).",
  );
}

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
  devIndicators: false,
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
