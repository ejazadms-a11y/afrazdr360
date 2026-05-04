/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "www.doctor360.co.nz" },
      { protocol: "https", hostname: "doctor360.co.nz" },
      { protocol: "https", hostname: "drips.nz" },
      { protocol: "https", hostname: "www.drips.nz" },
      { protocol: "https", hostname: "cannaplus.co.nz" },
      { protocol: "https", hostname: "www.cannaplus.co.nz" },
      { protocol: "https", hostname: "mrhealthcare.co.nz" },
      { protocol: "https", hostname: "www.mrhealthcare.co.nz" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
