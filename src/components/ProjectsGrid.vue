<script setup lang="ts">
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard.vue'
</script>

<template>
  <section id="projects" class="mb-40">
    <h3 class="text-2xl font-bold uppercase tracking-[0.2em] text-slate-400ont-bold mb-5">
      Projects
    </h3>
    
    <div class="flex flex-col gap-10">
      <ProjectCard 
        v-for="project in projects" 
        :key="project.title"
        v-bind="project"
      />
    </div>
  </section>
</template>