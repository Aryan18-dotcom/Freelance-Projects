import { networkInterfaces } from "node:os";
import type { NextConfig } from "next";

function isPrivateIPv4(address: string) {
  const [first, second] = address.split(".").map(Number);
  return first === 10 ||
    (first === 172 && second >= 16 && second <= 31) ||
    (first === 192 && second === 168);
}

const lanOrigins = Object.values(networkInterfaces())
  .flatMap((interfaces) => interfaces ?? [])
  .filter((network) => network.family === "IPv4" && !network.internal && isPrivateIPv4(network.address))
  .map((network) => network.address);

const nextConfig: NextConfig = {
  allowedDevOrigins: process.env.NODE_ENV === "development" ? lanOrigins : [],
  poweredByHeader: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" }
    ]
  }
};

export default nextConfig;
