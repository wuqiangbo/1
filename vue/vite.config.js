import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// 导入自动导入和组件注册插件
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
// 导入 Element Plus 解析器
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
// 导入 Element Plus 主题定制插件
import ElementPlus from 'unplugin-element-plus/vite'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),

    // 自动导入 API (如 ref, reactive 等) 和 Element Plus 组件
    AutoImport({
      resolvers: [
        ElementPlusResolver({
          importStyle: 'sass' // 使用 sass 样式以便进行主题定制
        }),
      ],
    }),

    // 自动注册组件
    Components({
      resolvers: [
        ElementPlusResolver({
          importStyle: 'sass' // 使用 sass 样式
        }),
      ],
    }),

    // Element Plus 按需定制主题配置
    ElementPlus({
      useSource: true, // 使用源码以便进行 SCSS 变量覆盖
    }),
  ],

  resolve: {
    alias: {
      // 配置 @ 别名指向 src 目录
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },

  css: {
    preprocessorOptions: {
      scss: {
        // 【关键修改】启用现代 Sass API，消除弃用警告
        api: 'modern-compiler',

        // 自动导入全局样式变量/混入
        additionalData: `
          @use "@/assets/css/index.scss" as *;
        `,
      }
    }
  }
})