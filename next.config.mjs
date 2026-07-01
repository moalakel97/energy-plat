/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Content is fully static; enable typed routes off to keep JSON-driven routing simple.
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
