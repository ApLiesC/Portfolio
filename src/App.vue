<script setup lang="ts">
import { ref, nextTick } from 'vue'

import Sidebar from './components/Sidebar.vue'
import Content from './components/Content.vue'
import ProjectDetail from './components/ProjectDetail.vue'

import GrainBackground from './assets/GrainBackground.vue'
import type { Project } from './data/projects'

const selectedProject = ref<Project | null>(null)
const contentScrollPosition = ref(0)

function openProject(project: Project) {
  // Remember the current scroll position
  contentScrollPosition.value = window.scrollY

  selectedProject.value = project

  // Prevent the background page from scrolling
  document.body.style.overflow = 'hidden'
}

async function closeProject() {
  selectedProject.value = null

  document.body.style.overflow = ''

  // Wait until the original content is rendered again
  await nextTick()

  // Restore the previous scroll position
  window.scrollTo({
    top: contentScrollPosition.value,
    behavior: 'instant',
  })
}
</script>

<template>
  <div class="relative min-h-screen bg-[#0a0a0a] overflow-x-hidden">

    <Sidebar />

    <main class="relative min-h-screen lg:ml-110">

      <!-- Original Content -->
      <div
        v-show="!selectedProject"
        class="min-h-screen"
      >
        <Content @select-project="openProject" />
      </div>

      <!-- Project Detail Page -->
      <Transition name="project-slide">
        <div
          v-if="selectedProject"
          class="fixed inset-y-0 right-0 left-0 z-40
                 overflow-y-auto bg-[#0a0a0a]
                 lg:left-110"
        >
          <ProjectDetail
            :project="selectedProject"
            @close="closeProject"
          />
        </div>
      </Transition>

    </main>

    <GrainBackground />

  </div>
</template>

<style>
.project-slide-enter-active {
  transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
}

.project-slide-leave-active {
  transition: transform 0.55s cubic-bezier(0.4, 0, 0.6, 1);
}

.project-slide-enter-from,
.project-slide-leave-to {
  transform: translateX(100%);
}

.project-slide-enter-to,
.project-slide-leave-from {
  transform: translateX(0);
}
</style>
