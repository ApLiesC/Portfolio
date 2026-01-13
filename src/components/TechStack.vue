<script setup lang="ts">
import TechCard from './TechCard.vue'
import { technologies } from '../data/technologies'
</script>

<template>
  <section id="techstack" class="mb-40">
    <h3 class="text-2xl font-bold uppercase tracking-[0.2em] text-slate-400ont-bold mb-5">
      Tech Stack
    </h3>
    
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
      <TechCard 
        v-for="tech in technologies" 
        :key="tech.name"
        v-bind="tech"
      />
    </div>
  </section>
</template>