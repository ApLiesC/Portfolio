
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
  contentScrollPosition.value = window.scrollY
  selectedProject.value = project

  document.body.style.overflow = 'hidden'
}

async function closeProject() {
  selectedProject.value = null

  document.body.style.overflow = ''

  await nextTick()

  window.scrollTo({
    top: contentScrollPosition.value,
    behavior: 'instant',
  })
}
</script>

<template>
  <div class="relative min-h-screen bg-[#0a0a0a] overflow-x-clip">

    <Sidebar
      :detail-open="!!selectedProject"
      @close-project="closeProject"
    />

    <main class="relative min-h-screen lg:ml-110">

      <!-- Original Content -->
      <div class="min-h-screen">
        <Content
          @select-project="openProject"
        />
      </div>

      <!-- Project Detail -->
      <Transition name="project-slide">
        <div
          v-if="selectedProject"
          :key="selectedProject.title"
          class="project-panel fixed inset-0 z-40
                overflow-y-auto overscroll-y-contain bg-[#111111]
                lg:left-110"
          data-lenis-prevent
          :class="{
            'project-panel-open': !!selectedProject
          }"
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
.project-panel {
  transform: translateX(100%);
  transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
}

/* Fully opened */
.project-panel-open {
  transform: translateX(0);
  pointer-events: auto;
}

/* Initial appearance */
.project-slide-enter-active {
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.project-slide-enter-from {
  transform: translateX(100%);
}

/* Closing */
.project-slide-leave-active {
  transition: transform 0.45s cubic-bezier(0.4, 0, 0.6, 1);
}

.project-slide-leave-to {
  transform: translateX(100%);
}
</style>
