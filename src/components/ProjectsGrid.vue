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
  <section id="projects" class="mb-40">
    <h3 class="mb-5 text-center text-[42px] leading-none font-bold text-white min-[810px]:text-[74px] min-[1080px]:text-left min-[1080px]:text-[90px]">
      PROJECTS
    </h3>

    <div class="flex flex-col gap-10">
      <ProjectCard
        v-for="project in projects"
        :key="project.title"
        v-bind="project"
        @select="project.component && emit('select-project', project)"
        @preview-enter="project.component && emit('preview-project', project)"
        @preview-leave="emit('clear-preview')"
      />
    </div>
  </section>
</template>
