/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  images: { unoptimized: true },
  // Addresses from the old website, sent to the matching page on this one.
  async redirects() {
    return [
      { source: "/author/waheedarshad/", destination: "/about/", permanent: true },
      { source: "/affiliate-disclosure-waheedfreelancer-com/", destination: "/affiliate-disclosure/", permanent: true },
      { source: "/category/:path*/", destination: "/blog/", permanent: true },
      { source: "/projects/large-scale-excel-data-cleaning/", destination: "/projects/", permanent: true },
    ];
  },
  // The admin editor is a plain HTML page in public/admin/.
  async rewrites() {
    return [{ source: "/admin/", destination: "/admin/index.html" }];
  },
};
export default nextConfig;
