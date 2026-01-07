<script setup lang="ts">
import About from './About.vue'
import TechStack from './TechStack.vue'
import ProjectsGrid from './ProjectsGrid.vue'
import Education from './Education.vue'
</script>

<template>
  <div class="lg:ml-[30%] min-h-screen bg-slate-950 text-slate-300 px-6 md:px-12 lg:px-24 py-24">
    <div class="max-w-2xl">
      <About />
      <Education/>
      <TechStack />
      <ProjectsGrid />
      
      </div>
  </div>
</template>