
/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/periods-time-se-pehle-aana-doctor-moradabad",
        destination: "/periods-time-se-pehle-aana-doctor",
        permanent: true,
      },
      {
        source: "/shadi-ke-baad-pregnancy-problem-doctor-moradabad",
        destination: "/shadi-ke-baad-pregnancy-problem-doctor",
        permanent: true,
      },
      {
        source: "/periods-mein-zyada-dard-doctor-moradabad",
        destination: "/periods-ke-time-zyada-dard-doctor",
        permanent: true,
      },
      {
        source: "/normal-delivery-after-c-section-doctor-moradabad",
        destination: "/normal-delivery-after-c-section-doctor",
        permanent: true,
      },
      {
        source: "/water-birth-and-normal-delivery-moradabad",
        destination: "/water-birth-normal-delivery-moradabad",
        permanent: true,
      },
       {
        source: "/doctor-for-womens-stomach-problems",
        destination: "/doctor-for-women-stomach-problems",
        permanent: true,
      },
       {
        source: "/laparoscopic-hysterectomy-in-moradabad",
        destination: "/laparoscopic-hysterectomy-moradabad",
        permanent: true,
      },
      {
        source: "/dr-priyanka-gynec-moradabad",
        destination: "/dr-priyanka-gynaec-moradabad",
        permanent: true,
      },
       
    ];
  },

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
