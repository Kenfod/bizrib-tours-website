/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cfjjbqbneejeoomhtigx.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/tour-images/**",
      },
    ],
  },
  // output: "export",
};

export default nextConfig;
