<script setup lang="ts">
defineProps<{
  name: string;
  icon: string; // This can be a URL or a component
  description: string;
}>();
</script>

<template>
  <div class="group flex items-start gap-4 p-4 rounded-xl border border-slate-800 bg-slate-900/30 hover:bg-slate-900/60 hover:border-sky-400/50 transition-all duration-300">
    <div class="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-lg bg-slate-800 group-hover:bg-sky-400/10 transition-colors">
      <img :src="icon" :alt="name" class="w-8 h-8 object-contain" />
    </div>

    <div>
      <h4 class="text-slate-100 font-semibold text-base">{{ name }}</h4>
      <p class="text-slate-500 text-sm mt-1 leading-snug">
        {{ description }}
      </p>
    </div>
  </div>
</template>