
<script setup lang="ts">
defineProps<{
  title: string;
  description: string;
  tech: string[];
  date?: string;
  link?: string;
  image?: string;
}>();
</script>

<template>
  <component
    :is="link ? 'a' : 'div'"
    :href="link || undefined"
    :target="link ? '_blank' : undefined"
    :rel="link ? 'noreferrer' : undefined"
    class="group relative block w-full rounded-2xl px-4 py-6
           transition-all duration-300 ease-out
           hover:translate-x-1.5 hover:-translate-y-1
           hover:bg-white/[0.035]
           hover:shadow-[0_12px_35px_rgba(0,0,0,0.18)]
           min-[810px]:px-6 min-[810px]:py-8"
  >
    <!-- Animated Arrow -->
    <div
      v-if="link"
      class="absolute right-6 top-8 -rotate-45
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
      class="grid grid-cols-1 gap-5
             md:grid-cols-[2fr_3fr] md:gap-10
             lg:gap-16"
    >
      <!-- Left: Project Name, Date & Technologies -->
      <div>
        <h4
          class="text-3xl font-bold tracking-tight text-slate-100
                 transition-colors duration-300
                 group-hover:text-[#E76F51]"
        >
          {{ title }}
        </h4>

        <!-- Technologies -->
        <p
          v-if="tech.length"
          class="mt-3 text-lg font-medium tracking-tight
                 leading-relaxed text-slate-300
                 transition-colors duration-300
                 group-hover:text-slate-200"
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

    <!-- Optional Project Image -->
    <div
      v-if="image"
      class="mt-8 w-full overflow-hidden rounded-lg"
    >
      <img
        :src="image"
        :alt="title"
        class="max-h-96 w-full object-cover
               grayscale transition-all duration-500 ease-out
               group-hover:grayscale-0
               group-hover:scale-[1.02]"
      />
    </div>
  </component>
</template>
