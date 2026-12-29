<script setup lang="ts">
import TechCard from './TechCard.vue'
import { techCategories } from '../data/technologies'
</script>

<template>
  <section id="techstack" aria-labelledby="techstack-heading" class="page-section">
    <h2 id="techstack-heading" class="type-heading gutter mb-10">Tech Stack</h2>

    <!-- One row per category: name on the left, tools in two columns -->
    <div
      v-for="group in techCategories"
      :key="group.category"
      class="gutter grid gap-6 border-t border-ivory/20 py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-x-10"
    >
      <h3 class="type-title min-w-0 text-balance wrap-break-word">{{ group.category }}</h3>
      <ul class="grid content-start gap-x-10 gap-y-8 sm:grid-cols-2">
        <TechCard v-for="tech in group.technologies" :key="tech.name" v-bind="tech" />
      </ul>
    </div>
  </section>
</template>