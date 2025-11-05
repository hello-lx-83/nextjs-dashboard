import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  // 配置外部包，解决 Google Fonts 下载问题
  serverExternalPackages: [],
  // 增加构建超时时间
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
      };
    }
    return config;
  },
};

export default nextConfig;
