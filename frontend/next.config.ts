import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ⚠️ [VULN] 모든 외부 이미지 도메인 허용
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**", // 🚨 와일드카드 - 모든 호스트 허용
      },
    ],
  },
};

export default nextConfig;
