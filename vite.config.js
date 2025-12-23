import { defineConfig } from 'vite'
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
import { fileURLToPath, URL } from 'node:url'
import path from 'node:path'
import vue from '@vitejs/plugin-vue'

//自动引入组件、SvgIcon
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
// px 转换 rem
import {
  ElementPlusResolver,
  VueUseComponentsResolver,
  VueUseDirectiveResolver,
} from 'unplugin-vue-components/resolvers'
import postCssPxToRem from 'postcss-pxtorem'
export default defineConfig({
  plugins: [vue(),
  AutoImport({
    include: [
      /\.[tj]sx?$/, // .ts, .tsx, .js, .jsx
      /\.vue$/,
      /\.vue\?vue/, // .vue
      /\.md$/, // .md
    ],
    imports: ['vue', 'pinia', 'vue-router', '@vueuse/core'],
    eslintrc: {
      // 启用
      enabled: true,
      // 生成自动导入json文件位置
      filepath: './.eslintrc-auto-import.json',
      // 全局属性值
      globalsPropValue: true,
    },
    dirs: ['./src/api/**', './src/stores'],
    resolvers: [ElementPlusResolver()],
  }),
  Components({
    dirs: ['src/components/', 'src/views/'],
    include: [/\.vue$/, /\.vue\?vue/, /\.md$/],
    resolvers: [
      ElementPlusResolver(),
      VueUseComponentsResolver(),
      VueUseDirectiveResolver(),
    ],
  }),
  createSvgIconsPlugin({
    // 指定图标文件夹路径
    iconDirs: [path.resolve(process.cwd(), 'src/assets/icons')],
    // 指定 symbolId 格式
    symbolId: 'icon-[dir]-[name]',
  }),
  ],
  css: {
    postcss: {
      plugins: [
        postCssPxToRem({
          // 自适应，px>rem转换
          rootValue: 16, // 1rem的大小
          propList: ['*'], // 需要转换的属性，这里选择全部都进行转换
        }),
      ],
    },
  },
  resolve: {
    //使用@实现路径引入
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      output: {
        assetFileNames: (assetInfo) => {
          let extType = assetInfo.name.split('.').at(1)
          if (/png|jpe?g|svg|gif|tiff|bmp|ico/i.test(extType)) {
            extType = 'img'
          }
          return `assets/${extType}/[name].[hash][extname]`
        },
        chunkFileNames: 'assets/js/[name].[hash].js',
        entryFileNames: 'assets/js/[name].[hash].js',
      },
    },
  },
  productionSourceMap: false, //关闭打包之后js的map文件 必须要加，否则打包之后map文件存在漏洞
})
