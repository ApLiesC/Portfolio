<script setup lang="ts">
defineProps<{
  name: string;
  icon: string; // This can be a URL or a component
  description: string;
}>();
</script>

<template>
  <div class="group flex items-center gap-5 transition-all duration-300">
    <div class="shrink-0 flex items-center justify-center">
      <img 
        :src="icon" 
        :alt="name" 
        class="w-10 h-10 object-contain" 
      />
    </div>

    <div class="flex flex-col justify-center">
      <h4 class="text-slate-100 text-2xl font-bold leading-none transition-colors group-hover:text-white">
        {{ name }}
      </h4>
      <p class="text-slate-500 text-sm mt-2 leading-snug">
        {{ description }}
      </p>
    </div>
  </div>
</template>