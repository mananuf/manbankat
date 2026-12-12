/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Fully static build (./out) — served by Render as a Static Site.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
