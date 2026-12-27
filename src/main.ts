import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { createSmoothScroll } from './portfolioScroll'

createApp(App).mount('#app')
createSmoothScroll()