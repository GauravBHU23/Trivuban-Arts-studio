import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  allowedDevOrigins: [
    "127.0.0.1",
    "nilsa-nonprophetical-subdistinctively.ngrok-free.dev",
  ],
};

export default nextConfig;
