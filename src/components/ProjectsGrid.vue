<script setup lang="ts">
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard.vue'

type Project = (typeof projects)[number]

const emit = defineEmits<{
  //'select-project': [project: Project]
  'preview-project': [project: Project]
  'clear-preview': []
}>()
</script>

<template>
  <section id="projects" class="page-section">
    <h3 class="gutter type-heading">Projects</h3>

    <div class="gutter grid items-start gap-3 pt-4 md:grid-cols-[0.5fr_2fr] md:gap-0">
      <p class="flex items-center gap-2 font-mono text-copy leading-normal font-normal tracking-wide uppercase">
        <span
          aria-hidden="true"
          class="h-3 w-8 shrink-0 bg-[repeating-linear-gradient(90deg,currentColor_0_3px,transparent_3px_4px,currentColor_4px_5px,transparent_5px_7px)]"
        />
        {{ projects.length }} projects
      </p>

      <p class="type-body">
        A selection of web applications, machine learning and computer vision projects I've worked on.
      </p>
    </div>

    <ul class="mt-12 md:mt-20">
      <li v-for="project in projects" :key="project.title" class="border-b border-white/20">
        <!-- Add back to ProjectCard when details are ready:
          @select="project.component && emit('select-project', project)" -->
        <ProjectCard
          v-bind="project"
          
          @preview-enter="project.component && emit('preview-project', project)"
          @preview-leave="emit('clear-preview')"
        />
      </li>
    </ul>
  </section>
</template>