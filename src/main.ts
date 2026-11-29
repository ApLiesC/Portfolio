import { createApp } from 'vue'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import './style.css'
import App from './App.vue'

const lenis = new Lenis({
  lerp: 0.018,
  smoothWheel: true,
  wheelMultiplier: 1.1,
  touchMultiplier: 1.5,
  syncTouch: false,
  infinite: false,
})

function raf(time: number) {
  lenis.raf(time)
  requestAnimationFrame(raf)
}

requestAnimationFrame(raf)

createApp(App).mount('#app')
