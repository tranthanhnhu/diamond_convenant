/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  pageExtensions: ["ts", "tsx", "js", "jsx"],
  output: "export",  
  images: { unoptimized: true }, 
  serverExternalPackages: ["@mdx-js/mdx", "shiki"],
};

export default nextConfig;