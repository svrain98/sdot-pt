/** @type {import('next').NextConfig} */
const nextConfig = {
  // 2026-04-21: Missing ActionQueueContext 진단용 — 나중에 true 로 복원 가능
  reactStrictMode: false,
  // 발표용 정적 자산 전용 앱 — 이미지 최적화 끄고 원본 그대로 서빙
  images: { unoptimized: true },
};

export default nextConfig;
