<script setup lang="ts">
const skills = ['Vue 3', 'TypeScript', 'Tailwind CSS', 'Vite', 'Node.js', 'Git'];
</script>

<template>
  <section id="tech" class="mb-32 scroll-mt-24">
    <h3 class="text-slate-100 font-bold mb-8 uppercase tracking-widest text-sm">Tech Stack</h3>
    <div class="flex flex-wrap gap-3">
      <span v-for="skill in skills" :key="skill"
            class="px-3 py-1 bg-sky-400/10 text-sky-400 rounded-full text-xs font-medium border border-sky-400/20">
        {{ skill }}
      </span>
    </div>
  </section>
</template>