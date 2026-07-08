import { createApp } from 'vue'
import { createPinia } from 'pinia'
import 'glass-ui-vue/styles'
import './style.css'
import GlassUI from 'glass-ui-vue'
import App from './App.vue'

const app = createApp(App)
app.use(createPinia())
app.use(GlassUI)
app.mount('#app')
