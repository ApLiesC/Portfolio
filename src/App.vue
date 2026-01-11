<script setup lang="ts">
import Sidebar from './components/Sidebar.vue'
import Content from './components/Content.vue'
import Grain from './assets/Grain.vue'
</script>

<template>
  <div class="relative min-h-screen bg-slate-950 selection:bg-sky-500/30 overflow-x-hidden">
    <Grain />
    
    <Sidebar />
    <Content />
  </div>
</template>