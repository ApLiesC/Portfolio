<script setup lang="ts">
defineProps<{
  title: string;
  description: string;
  tech: string[];
  link?: string;
  image?: string; // Optional image path
}>();
</script>

<template>
  <div class="group flex flex-col border border-slate-800 bg-slate-950/50 hover:border-slate-700 transition-all duration-300">
    
    <div class="h-60 overflow-hidden bg-slate-900 flex items-center justify-center border-b border-slate-800">
      <img v-if="image" :src="image" :alt="title" class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
      <div v-else class="text-slate-800 font-bold text-4xl select-none uppercase tracking-tighter">
        Preview
      </div>
    </div>

    <div class="p-10">
      <div class="flex justify-between items-start gap-10">
        <div>
          <h4 class="text-2xl text-slate-100 font-bold tracking-tight uppercase group-hover:text-sky-400 transition-colors">
            {{ title }}
          </h4>
          <p class="mt-4 text-slate-400 text-base leading-relaxed max-w-xl">
            {{ description }}
          </p>
        </div>

        <a v-if="link" :href="link" target="_blank" 
           class="p-4 border border-slate-800 text-slate-500 hover:text-sky-400 hover:border-sky-400/50 transition-all shrink-0 uppercase text-xs font-bold tracking-widest">
           View Project
        </a>
      </div>

      <div class="mt-8 flex flex-wrap gap-4">
        <span v-for="t in tech" :key="t" 
              class="text-[11px] text-slate-500 uppercase tracking-[0.15em] font-black border border-slate-800 px-4 py-2 bg-slate-900/50">
          {{ t }}
        </span>
      </div>
    </div>
  </div>
</template>