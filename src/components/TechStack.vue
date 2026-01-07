<script setup lang="ts">
import TechCard from './TechCard.vue'
import { technologies } from '../data/technologies'
</script>

<template>
  <section id="techstack" class="mb-48 scroll-mt-24">
    <h3 class="text-xl *:text-slate-100 font-bold mb-12 uppercase tracking-[0.2em] text-sm">
      Tech Stack
    </h3>
    
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <TechCard 
        v-for="tech in technologies" 
        :key="tech.name"
        v-bind="tech"
      />
    </div>
  </section>
</template>