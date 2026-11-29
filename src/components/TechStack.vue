<script setup lang="ts">
import TechCard from './TechCard.vue'
import { technologies } from '../data/technologies'
</script>

<template>
  <section id="techstack" class="mb-40">
    <h3
      class="mb-10 text-center text-[42px] leading-none font-bold text-white
             min-[810px]:text-[74px]
             min-[1080px]:text-left min-[1080px]:text-[90px]"
    >
      TECH STACK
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