<script setup lang="ts">
import About from './About.vue'
import TechStack from './TechStack.vue'
import ProjectsGrid from './ProjectsGrid.vue'
import Education from './Education.vue'
import type { Project } from '../data/projects'

const emit = defineEmits<{
  selectProject: [project: Project]
}>()
</script>

<template>
  <div class="min-h-screen text-slate-300
            px-5 py-12
            sm:px-6 sm:py-16
            md:px-8 md:py-20
            lg:px-10 lg:py-20">

    <div class="w-full max-w-none">

      <About />

      <ProjectsGrid
        @select-project="emit('selectProject', $event)"
      />

      <TechStack />

      <Education />

    </div>
  </div>
</template>