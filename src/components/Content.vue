<script setup lang="ts">
import About from './About.vue'
import TechStack from './TechStack.vue'
import ProjectsGrid from './ProjectsGrid.vue'
import Education from './Education.vue'
</script>

<template>
  <div class="lg:ml-110 min-h-screen text-slate-300 p-20">
    <div class="max-w-6xl">
      <About />
      <TechStack />
      <ProjectsGrid />
      <Education/>
    </div>
  </div>
</template>