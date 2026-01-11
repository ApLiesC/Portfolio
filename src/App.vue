<script setup lang="ts">
import Sidebar from './components/Sidebar.vue'
import Content from './components/Content.vue'
import GrainBackground from './assets/GrainBackground.vue'
import GridBackground from './assets/GridBackground.vue' // New import
</script>

<template>
  <div class="relative min-h-screen bg-slate-950 selection:bg-sky-500/30 overflow-x-hidden">
    <GridBackground />
    
    <Sidebar />
    <Content />

    <GrainBackground />
  </div>
</template>