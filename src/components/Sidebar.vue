<script setup lang="ts">
import { nextTick } from 'vue'
import { socials } from '../data/socials'
import LannaPixelBackground from '../assets/LannaPixelBackground.vue'

const props = defineProps<{
  detailOpen: boolean
}>()

const emit = defineEmits<{
  closeProject: []
}>()

const links = [
  { label: 'About', id: 'about' },
  { label: 'Education', id: 'education' },
  { label: 'Tech Stack', id: 'techstack' },
  { label: 'Projects', id: 'projects' },
]

async function scrollToSection(section: string) {
  await nextTick()

  // Wait for the detail page to close and the main content to render
  requestAnimationFrame(() => {
    const element = document.getElementById(section)

    if (!element) return

    const top = element.getBoundingClientRect().top + window.scrollY

    window.scrollTo({
      top,
      behavior: 'smooth',
    })
  })
}

async function navigateToSection(section: string) {
  if (props.detailOpen) {
    emit('closeProject')
    await scrollToSection(section)
    return
  }

  scrollToSection(section)
}

async function handleSidebarClick() {
  if (!props.detailOpen) return

  emit('closeProject')
  await scrollToSection('projects')
}
</script>

<template>
  <aside
    @click="handleSidebarClick"
    class="lg:fixed lg:w-110 h-screen p-10 flex flex-col justify-between border-r-2 border-[#1a1a1a] relative overflow-hidden"
  >
    <LannaPixelBackground />

    <div class="relative z-10 mb-10">
      <h1 class="text-5xl text-slate-100 font-bold tracking-tight leading-[1.2]">
        Apisit Liesmann
      </h1>

      <h2 class="text-3xl text-slate-400 font-medium tracking-tight pt-4">
        Full Stack Web Developer
      </h2>

      <p class="text-3xl text-slate-600 font-medium leading-relaxed pt-2">
        Thailand
      </p>
    </div>

    <nav class="relative z-10 grow flex items-center">
      <div class="space-y-4 w-full">
        <button
          v-for="link in links"
          :key="link.id"
          type="button"
          @click="navigateToSection(link.id)"
          class="block w-full text-left text-2xl font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-slate-100 transition-colors"
        >
          {{ link.label }}
        </button>
      </div>
    </nav>

    <div class="relative z-10 flex flex-col gap-4 pt-10">
      <a
        v-for="social in socials"
        :key="social.name"
        :href="social.url"
        class="text-2xl text-slate-400 hover:text-slate-100 font-medium transition-colors"
      >
        {{ social.name }}
      </a>
    </div>
  </aside>
</template>