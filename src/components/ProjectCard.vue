
<script setup lang="ts">
defineProps<{
  title: string;
  description: string;
  tech: string[];
  date?: string;
  link?: string;
  image?: string;
  component?: string;
}>()

const emit = defineEmits<{
  select: []
  'preview-enter': []
  'preview-leave': []
}>()
</script>

<template>
  <button
    type="button"
    :disabled="!component"
    @click="component && emit('select')"
    @mouseenter="component && emit('preview-enter')"
    @mouseleave="component && emit('preview-leave')"
    :class="[
      'group relative block w-full rounded-2xl px-4 py-6 text-left',
      'transition-all duration-300 ease-out',
      'min-[810px]:px-6 min-[810px]:py-8',

      component
        ? 'cursor-pointer hover:translate-x-1.5 hover:-translate-y-1 hover:bg-white/[0.035] hover:shadow-[0_12px_35px_rgba(0,0,0,0.18)]'
        : 'cursor-default hover:bg-white/[0.015]'
    ]"
  >
    <!-- Animated Arrow: Only for projects with detail pages -->
    <div
      v-if="component"
      class="absolute right-6 top-8 z-10 -rotate-45
             text-[#E76F51] opacity-60
             transition-all duration-300 ease-out
             group-hover:translate-x-1.5
             group-hover:-translate-y-1.5
             group-hover:opacity-100"
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        class="h-5 w-5"
        aria-hidden="true"
      >
        <path
          d="M15 5l-1.41 1.41L18.17 11H2v2h16.17l-4.59 4.59L15 19l7-7-7-7z"
        />
      </svg>
    </div>

    <!-- Main Content -->
    <div
      class="relative z-10 grid grid-cols-1 gap-5
             md:grid-cols-[2fr_3fr] md:gap-10
             lg:gap-16"
    >
    <!-- Left: Project Name, Date & Technologies -->
      <div>
        <h4
          :class="[
            'text-3xl font-bold tracking-tight transition-colors duration-300',
            component
              ? 'text-slate-100 group-hover:text-[#E76F51]'
              : 'text-slate-300'
          ]"
        >
          {{ title }}
        </h4>

        <!-- Technologies -->
        <p
          v-if="tech.length"
          class="mt-3 text-lg font-medium tracking-tight
                 leading-relaxed text-slate-300"
        >
          {{ tech.join(' · ') }}
        </p>

        <!-- Project Date -->
        <p
          v-if="date"
          class="mt-3 text-sm font-medium uppercase
                 tracking-wider text-slate-500"
        >
          {{ date }}
        </p>
      </div>

      <!-- Right: Description -->
      <div class="md:pr-8">
        <p
          class="text-base leading-relaxed text-slate-400
                 transition-colors duration-300
                 group-hover:text-slate-300
                 lg:text-lg"
        >
          {{ description }}
        </p>
      </div>
    </div>
  </button>
</template>
