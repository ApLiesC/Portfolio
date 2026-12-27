<script setup lang="ts">
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard.vue'

const emit = defineEmits<{
  'select-project': [project: (typeof projects)[number]]
  'preview-project': [project: (typeof projects)[number]]
  'clear-preview': []
}>()
</script>

<template>
  <section id="projects" class="mb-40 text-[#eeefea]">
    <h3 class="px-4 font-display text-[clamp(5rem,14vw,15rem)] leading-none uppercase md:px-6">
      Projects
    </h3>

    <div class="grid items-start gap-3 px-4 pt-4 md:grid-cols-[0.5fr_2fr] md:gap-0 md:px-6">
      <p class="flex items-center gap-2 font-mono text-[clamp(1rem,1.15vw,1.25rem)] leading-normal font-normal tracking-wide uppercase">
        <span
          aria-hidden="true"
          class="h-3 w-8 shrink-0 bg-[repeating-linear-gradient(90deg,currentColor_0_3px,transparent_3px_4px,currentColor_4px_5px,transparent_5px_7px)]"
        />
        {{ projects.length }} projects
      </p>

      <p class="font-body text-[clamp(1rem,1.15vw,1.25rem)] leading-normal text-pretty">
        A selection of web applications, machine learning and computer vision projects I've worked on.
      </p>
    </div>

    <ul class="mt-12 md:mt-20">
      <li
        v-for="project in projects"
        :key="project.title"
        class="border-b border-white/20"
      >
        <ProjectCard
          v-bind="project"
          @select="project.component && emit('select-project', project)"
          @preview-enter="project.component && emit('preview-project', project)"
          @preview-leave="emit('clear-preview')"
        />
      </li>
    </ul>
  </section>
</template>