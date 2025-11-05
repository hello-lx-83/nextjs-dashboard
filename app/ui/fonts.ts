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