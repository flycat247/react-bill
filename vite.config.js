import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path"; // 需要引入 Node.js 的 path 模块

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"), // 将 @ 映射到 src 目录
    },
  },
});
