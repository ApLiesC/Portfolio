
<script setup lang="ts">
defineProps<{
  name: string;
  icon: string;
  description: string;
}>();
</script>

<template>
  <div class="grid grid-cols-[48px_1fr] items-start gap-5">
    <div class="flex items-start justify-center">
      <img
        :src="icon"
        :alt="name"
        :class="[
          'h-12 w-12 object-contain',
          name === 'Git & GitHub' ? 'brightness-0 invert' : ''
        ]"
      />
    </div>

    <div class="min-w-0">
      <h4 class="text-xl font-bold tracking-tight text-slate-100">
        {{ name }}
      </h4>

      <p class="mt-2 text-base leading-relaxed text-slate-400">
        {{ description }}
      </p>
    </div>
  </div>
</template>
