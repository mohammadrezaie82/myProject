import { createPinia } from 'pinia'
import { createApp } from 'vue'
import App from './App.vue'
import piniaPersist from 'pinia-plugin-persistedstate'

const pinia = createPinia()
pinia.use(piniaPersist)


createApp(App).use(pinia).mount('#app')
