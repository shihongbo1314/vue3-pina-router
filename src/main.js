import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import svgIcon from '@/components/svgIcon/SvgIcon.ts';
import './styles/style.css'

import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import zhCn from 'element-plus/es/locale/lang/zh-cn' // 引入中文语言包
const app = createApp(App)
const pinia = createPinia()
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
}
app.use(pinia)
app.use(router)
app.use(svgIcon);
app.use(ElementPlus, { locale: zhCn }) // 设置全局语言为中文
app.mount('#app')

function setRootFontSize() {
    const baseSize = 16; // 基准字体大小
    const scale = document.documentElement.clientWidth / 1920; // 设计稿宽度为375px
    document.documentElement.style.fontSize = `${baseSize * Math.min(scale, 2)}px`;
}

setRootFontSize();
// 隐藏警告
app.config.warnHandler = () => { }
console.warn = () => { }
app.config.productionTip = false
window.addEventListener('resize', setRootFontSize);
