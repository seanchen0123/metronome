import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import Components from 'unplugin-vue-components/vite'
import { VantResolver } from 'unplugin-vue-components/resolvers'
import compression from 'vite-plugin-compression'

// https://vite.dev/config/
export default defineConfig({
  base: '/metronome/',
  plugins: [
    vue(),
    Components({
      resolvers: [VantResolver()],
    }),
    compression({
      algorithm: 'gzip',
      ext: '.gz',
      threshold: 10240, // 仅压缩 >10KB 的文件
    }),
    compression({
      algorithm: 'brotliCompress',
      ext: '.br',
      threshold: 10240,
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
  build: {
    target: 'esnext',
    cssCodeSplit: true,
    sourcemap: false,
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: {
          // ✅ Vue 框架基础包
          'vue-vendor': ['vue', 'vue-router'],

          // ✅ 工具类库
          'utils-vendor': ['dayjs'],

          // ✅ 图标库
          'icons-vendor': ['@iconify/vue']

          // ✅ Tailwind 不用单独拆，因为它在构建阶段处理，不会占用运行时体积
        },
        // ✅ 输出文件名规则
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: ({ name }) => {
          if (/\.(css)$/.test(name ?? '')) return 'assets/css/[name]-[hash][extname]'
          if (/\.(png|jpe?g|svg|gif|webp)$/.test(name ?? '')) return 'assets/images/[name]-[hash][extname]'
          return 'assets/[name]-[hash][extname]'
        }
      }
    }
  }
})
