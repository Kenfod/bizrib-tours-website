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
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        port: "",
        pathname: "/a/**",
      },
    ],
  },
  // output: "export",
};

export default nextConfig;
