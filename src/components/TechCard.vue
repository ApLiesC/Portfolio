<script setup lang="ts">
import type { Tech } from '../data/technologies'

defineProps<Tech>()
</script>

<template>
  <li class="grid grid-cols-[2.5rem_minmax(0,1fr)] content-start items-start gap-x-4">
    <!-- Decorative: the name next to it already says what it is -->
    <img
      :src="icon"
      alt=""
      loading="lazy"
      class="size-10 object-contain"
      :class="{ 'brightness-0 invert': invert }"
    />

    <div>
      <h4 class="type-body font-bold">{{ name }}</h4>
      <p class="type-body mt-1 max-w-[40ch] text-ivory/70">
        {{ description }}
      </p>
    </div>
  </li>
</template>