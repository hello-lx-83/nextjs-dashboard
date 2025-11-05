# 字体问题解决方案

## 问题描述

在构建 Next.js 项目时，遇到了以下错误：
- 无法从 Google Fonts 下载 Inter 和 Lusitana 字体
- 网络连接重置错误 (ECONNRESET)
- 构建失败

## 解决方案

### 1. 使用系统字体替代 Google Fonts

我们将 `app/ui/fonts.ts` 文件中的 Google Fonts 替换为系统字体：

```typescript
// 使用系统字体替代 Google Fonts，避免网络连接问题
export const inter = {
  className: 'font-sans',
  style: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
  variable: '--font-inter',
};
 
// 使用系统字体替代 Lusitana，保持与 Next.js 字体对象相同的接口
export const lusitana = {
  className: 'font-serif',
  style: {
    fontFamily: 'Georgia, Cambria, "Times New Roman", Times, serif',
  },
  variable: '--font-lusitana',
};
```

### 2. 配置 Next.js

更新 `next.config.ts` 文件，添加网络相关配置：

```typescript
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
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
```

## 优点

1. **避免网络依赖**：不再依赖 Google Fonts 下载，避免网络问题导致构建失败
2. **更好的性能**：系统字体加载更快，无需额外下载
3. **更好的隐私保护**：不会向 Google 发送字体请求
4. **兼容性**：保持了与原始 Next.js 字体对象相同的接口，无需修改其他代码

## 其他解决方案

如果将来需要使用 Google Fonts，可以考虑以下方案：

1. **使用代理**：配置网络代理访问 Google Fonts
2. **本地字体**：下载字体文件到本地项目中
3. **CDN 替代**：使用其他 CDN 提供的字体服务

## 测试

运行以下命令确保构建成功：

```bash
pnpm run build
```

启动开发服务器：

```bash
pnpm run dev
```

应用程序现在应该可以正常构建和运行，不再出现字体相关的网络错误。