<script setup lang="ts">

defineProps<{
  title: string;
  description: string;
  tech: string[];
  link?: string; // link to github
}>();
</script>

<template>
  <div class="group p-6 rounded-xl border border-transparent hover:border-slate-800 hover:bg-slate-900/50 transition-all duration-300">
    <div class="flex justify-between items-start">
      <h4 class="text-slate-100 font-semibold group-hover:text-sky-400 transition-colors text-lg">
        {{ title }}
      </h4>
      <a v-if="link" :href="link" target="_blank" class="text-slate-500 hover:text-sky-400">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      </a>
    </div>
    
    <p class="mt-2 text-slate-400 text-sm leading-relaxed">
      {{ description }}
    </p>

    <div class="mt-4 flex flex-wrap gap-2">
      <span v-for="t in tech" :key="t" 
            class="text-[10px] text-slate-500 uppercase tracking-wider font-bold border border-slate-800 px-2 py-0.5 rounded">
        {{ t }}
      </span>
    </div>
  </div>
</template>