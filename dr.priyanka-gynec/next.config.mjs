
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },

  // Reduce the number of parallel build workers
  experimental: {
    cpus: 1,
  },

  // Use this project folder as the Turbopack root
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
