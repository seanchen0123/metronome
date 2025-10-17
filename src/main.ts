import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './style.css' // 确保这里导入了Tailwind CSS

// 初始化主题（从 localStorage 或系统偏好读取）
const userTheme = localStorage.getItem('metronome-theme')
const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches

if (userTheme === 'dark' || (!userTheme && systemPrefersDark)) {
  document.documentElement.classList.add('dark')
} else {
  document.documentElement.classList.remove('dark')
}

const app = createApp(App)

app.use(router)
app.mount('#app')
