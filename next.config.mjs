/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // static site: fast, free on Vercel, no server needed
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;
