/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  pageExtensions: ["ts", "tsx", "js", "jsx"],
  serverExternalPackages: ["@mdx-js/mdx", "shiki"],
};

export default nextConfig;
