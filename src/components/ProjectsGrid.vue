<script setup lang="ts">
import { projects } from '../data/portfolio'
import ProjectCard from './ProjectCard.vue'
</script>

<template>
  <section id="projects" class="mb-32 scroll-mt-24">
    <h3 class="text-slate-100 font-bold mb-8 uppercase tracking-widest text-sm">Projects</h3>
    <div class="space-y-6">
      <ProjectCard 
        v-for="project in projects" 
        :key="project.title"
        :title="project.title"
        :description="project.description"
        :tech="project.tech"
        :link="project.link"
      />
    </div>
  </section>
</template>