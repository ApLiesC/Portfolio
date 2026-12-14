<script setup lang="ts">
import { nextTick } from 'vue'
import type { Project } from '../../data/projects'

const emit = defineEmits<{
  close: []
}>()

defineProps<{
  project: Project
}>()

async function backToProjects() {
  emit('close')

  await nextTick()

  const element = document.getElementById('projects')

  if (!element) return

  const top = element.getBoundingClientRect().top + window.scrollY

  // Instant scroll, no animation
  window.scrollTo(0, top)
}
</script>

<template>
  <div class="min-h-screen p-10 md:p-20 text-slate-300 bg-[#111111]">

    <button
      @click="backToProjects"
      class="mb-12 flex items-center gap-3 text-slate-400 hover:text-white transition-colors"
    >
      <span class="text-xl">←</span>
      <span class="uppercase tracking-widest text-sm font-bold">
        Back to Projects
      </span>
    </button>

    <p class="text-[#E76F51] uppercase tracking-[0.2em] mb-5">
      {{ project.date }}
    </p>

    <h1 class="text-4xl md:text-6xl font-bold text-white mb-8">
      {{ project.title }}
    </h1>

    <p class="text-xl leading-relaxed text-slate-400 max-w-3xl mb-12">
      {{ project.description }}
    </p>

    <div class="mb-12">
      <h2 class="text-2xl font-bold text-white mb-5">
        Technologies
      </h2>

      <div class="flex flex-wrap gap-3">
        <span
          v-for="tech in project.tech"
          :key="tech"
          class="px-4 py-2 border border-[#333] rounded-full text-slate-300"
        >
          {{ tech }}
        </span>
      </div>
    </div>

    <a
      v-if="project.link"
      :href="project.link"
      target="_blank"
      rel="noopener noreferrer"
      class="inline-block text-[#E76F51] hover:text-white transition-colors"
    >
      View GitHub →
    </a>

  </div>
</template>