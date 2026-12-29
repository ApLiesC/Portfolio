<script setup lang="ts">
import { nextTick } from 'vue'
import { socials } from '../data/socials'
import AsciiKoiPond from './AsciiKoiPond.vue'
import LannaPixelBackground from '../assets/LannaPixelBackground.vue'

const props = defineProps<{
  detailOpen: boolean
}>()

const emit = defineEmits<{
  closeProject: []
}>()

const links = [
  { label: 'About', id: 'about' },
  { label: 'Projects', id: 'projects' },
  { label: 'Tech Stack', id: 'techstack' },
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

    const offset = 40
    const top =
      element.getBoundingClientRect().top +
      window.scrollY -
      offset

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
      :dim="0.65"
      :font-size="10"
      :fps="24"
    />
    <LannaPixelBackground />

    <div class="relative z-10 mb-10">
      <h1 class="text-5xl text-white font-bold tracking-tight leading-[1.1]">
        Apisit Liesmann
      </h1>

      <h2 class="text-3xl text-slate-200 font-medium tracking-tight pt-5">
        Software Engineer
      </h2>

      <p class="text-xl text-slate-400 font-medium tracking-wide pt-2">
        Chiang Mai, Thailand
      </p>
    </div>

    <nav class="relative z-10 grow flex items-center">
      <div class="w-full max-w-70">
        <button
          v-for="link in links"
          :key="link.id"
          type="button"
          @click.stop="navigateToSection(link.id)"
          class="group block w-full overflow-hidden text-left"
        >
          <span class="grid">
            <!-- Front -->
            <span
              class="col-start-1 row-start-1 px-4 py-4 text-2xl font-bold uppercase tracking-[0.2em] text-slate-300 transition-[translate] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] flip-active:-translate-y-full"
            >
              {{ link.label }}
            </span>

            <!-- Back -->
            <span
              aria-hidden="true"
              class="hidden! col-start-1 row-start-1 translate-y-full bg-[#D6D6D0] px-4 py-4 text-2xl font-bold uppercase tracking-[0.2em] text-[#1a1a1a] flip:grid! flip-active:translate-y-0 transition-[translate] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              {{ link.label }}
            </span>
          </span>
        </button>
      </div>
    </nav>

    <div class="relative z-10 flex flex-col gap-4 pt-10">
      <a
        v-for="social in socials"
        :key="social.name"
        :href="social.url"
        :target="social.name === 'GitHub' ? '_blank' : undefined"
        :rel="social.name === 'GitHub' ? 'noopener noreferrer' : undefined"
        class="group flex items-center gap-3 text-slate-400 transition-colors hover:text-slate-100"
      >
        <span class="shrink-0">
          <svg
            v-if="social.name === 'GitHub'"
            class="size-8"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.32.47-2.39 1.23-3.23-.12-.3-.53-1.53.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.66 1.65.25 2.88.13 3.18.77.84 1.23 1.91 1.23 3.23 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
          </svg>

          <svg
            v-else
            class="size-8"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </svg>
        </span>

        <span class="flex min-w-0 flex-col">
          <span class="text-body font-medium text-slate-500">
            {{ social.name }}
          </span>
          <span class="type-body truncate text-slate-100">
            {{ social.display }}
          </span>
        </span>
      </a>
    </div>
  </aside>
</template>
