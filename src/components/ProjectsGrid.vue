<script setup lang="ts">
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard.vue'
</script>

<template>
  <section id="projects" class="mb-48 scroll-mt-24">
    <h3 class="text-xl text-slate-100 font-bold mb-12 uppercase tracking-[0.2em]">
      Tech Stack
    </h3>
    
    <div class="flex flex-col gap-12">
      <ProjectCard 
        v-for="project in projects" 
        :key="project.title"
        v-bind="project"
      />
    </div>
  </section>
</template>