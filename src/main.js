import { createApp } from 'vue'
import App from './App.vue'
import './registerServiceWorker'
import './interceptors'
import router from './router'
import store from './store'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import axios from 'axios'
import qs from 'qs'




const app = createApp(App)
// js挂载全局变量
// app.config.globalProperties.axios = axios
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
// 注册element-ui图标
app.config.globalProperties.$axios=axios
app.config.globalProperties.$qs=qs
app.use(ElementPlus,{/* size: 'small',*/ zIndex: 3000 })
app.use(store)
app.use(router)
app.mount('#app')