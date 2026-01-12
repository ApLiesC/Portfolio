<script setup lang="ts">
import Sidebar from './components/Sidebar.vue'
import Content from './components/Content.vue'
import GrainBackground from './assets/GrainBackground.vue'
import GridBackground from './assets/GridBackground.vue' // New import
</script>

<template>
  <div class="relative min-h-screen bg-[#0a0a0a] overflow-x-hidden">
    
    <Sidebar />
    <Content />

    <GrainBackground/>
  </div>
</template>