<script setup lang="ts">
import type { Project } from '../data/projects'

import CivetProject from './project_details/CivetProject.vue'


defineProps<{
  project: Project
}>()

const componentMap = {
  CivetProject,
}

defineEmits<{
  close: []
}>()
</script>

<template>
  <div class="min-h-screen">
    <component
      :is="componentMap[project.component as keyof typeof componentMap]"
      :project="project"
      @close="$emit('close')"
    />
  </div>
</template>