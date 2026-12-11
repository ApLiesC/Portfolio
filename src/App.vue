
<script setup lang="ts">
import { ref, computed, nextTick } from 'vue'

import Sidebar from './components/Sidebar.vue'
import Content from './components/Content.vue'
import ProjectDetail from './components/ProjectDetail.vue'

import GrainBackground from './assets/GrainBackground.vue'
import type { Project } from './data/projects'

const selectedProject = ref<Project | null>(null)
const hoveredProject = ref<Project | null>(null)

const contentScrollPosition = ref(0)

const activeProject = computed(() =>
  selectedProject.value || hoveredProject.value
)

function previewProject(project: Project) {
  if (selectedProject.value) return

  hoveredProject.value = project
}

function clearPreview() {
  hoveredProject.value = null
}

function openProject(project: Project) {
  hoveredProject.value = null

  contentScrollPosition.value = window.scrollY
  selectedProject.value = project

  document.body.style.overflow = 'hidden'
}

async function closeProject() {
  selectedProject.value = null
  hoveredProject.value = null

  document.body.style.overflow = ''

  await nextTick()

  window.scrollTo({
    top: contentScrollPosition.value,
    behavior: 'instant',
  })
}
</script>

<template>
  <div class="relative min-h-screen bg-[#0a0a0a] overflow-x-hidden">

    <Sidebar
      :detail-open="!!selectedProject"
      @close-project="closeProject"
    />

    <main class="relative min-h-screen lg:ml-110">

      <!-- Original Content -->
      <div class="min-h-screen">
        <Content
          @select-project="openProject"
          @preview-project="previewProject"
          @clear-preview="clearPreview"
        />
      </div>


      <!-- Project Detail / Hover Preview -->
      <Transition name="project-slide">
        <div
          v-if="activeProject"
          :key="activeProject.title"
          class="project-panel fixed inset-y-0 right-0 left-0 z-40
                overflow-y-auto overscroll-y-contain bg-[#111111]
                lg:left-110"
          data-lenis-prevent
          :class="{
            'project-panel-preview': !selectedProject,
            'project-panel-open': !!selectedProject
          }"
        >
          <ProjectDetail
            :project="activeProject"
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

/* Hover preview */
.project-panel-preview {
  transform: translateX(calc(100% - 150px));
  pointer-events: none;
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
