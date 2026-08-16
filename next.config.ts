import type { NextConfig } from "next";

// GitHub Actions sets GITHUB_REPOSITORY="owner/repo". When building on GitHub
// Pages the site lives at /<repo>/, so assets/routes are prefixed. Locally
// (and in client builds) this is empty and the site serves from the root.
const repoName = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "";
const basePath = repoName ? `/${repoName}` : "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
