<script setup lang="ts">
import About from './About.vue'
import TechStack from './TechStack.vue'
import ProjectsGrid from './ProjectsGrid.vue'
import Education from './Education.vue'
import type { Project } from '../data/projects'

const emit = defineEmits<{
  selectProject: [project: Project]
  previewProject: [project: Project]
  clearPreview: []
}>()
</script>

<template>
  <div class="min-h-screen text-slate-300 px-5 py-12 sm:px-8 sm:py-16 md:px-12 md:py-20 lg:p-20">
    <div class="max-w-6xl">

      <About />

      <ProjectsGrid
        @select-project="emit('selectProject', $event)"
        @preview-project="emit('previewProject', $event)"
        @clear-preview="emit('clearPreview')"
      />

      <TechStack />
      
      <Education />

    </div>
  </div>
</template>
