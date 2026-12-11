<script setup lang="ts">
import { nextTick } from 'vue'
import { socials } from '../data/socials'
import AsciiKoiPond from './AsciiKoiPond.vue'

const props = defineProps<{
  detailOpen: boolean
}>()

const emit = defineEmits<{
  closeProject: []
}>()

const links = [
  { label: 'About', id: 'about' },
  { label: 'Tech Stack', id: 'techstack' },
  { label: 'Projects', id: 'projects' },
  { label: 'Education', id: 'education' },
]

// Custom vertical slide scrolling
function animateScrollTo(target: number) {
  const start = window.scrollY
  const distance = target - start
  const duration = 900
  let startTime: number | null = null

  function animate(currentTime: number) {
    if (startTime === null) startTime = currentTime

    const elapsed = currentTime - startTime
    const progress = Math.min(elapsed / duration, 1)

    // Smooth acceleration and deceleration
    const eased = progress < 0.5
      ? 4 * progress * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 3) / 2

    window.scrollTo(0, start + distance * eased)

    if (progress < 1) {
      requestAnimationFrame(animate)
    }
  }

  requestAnimationFrame(animate)
}

async function scrollToSection(section: string) {
  await nextTick()

  requestAnimationFrame(() => {
    const element = document.getElementById(section)

    if (!element) return

    const top = element.getBoundingClientRect().top + window.scrollY

    animateScrollTo(top)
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
    <AsciiKoiPond
      class="absolute inset-0 z-0 h-full w-full"
      :dim="0.60"
      :font-size="9"
      :fps="24"
    />

    <div class="relative z-10 mb-10">
      <h1 class="text-5xl text-slate-100 font-bold tracking-tight leading-[1.2]">
        Apisit Liesmann
      </h1>

      <h2 class="text-3xl text-slate-400 font-medium tracking-tight pt-4">
        Software Engineer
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
          @click.stop="navigateToSection(link.id)"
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
