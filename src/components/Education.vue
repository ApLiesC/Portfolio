
<script setup lang="ts">
import { educationData } from '../data/education'
</script>

<template>
  <section id="education" class="mb-5">
    <!-- Section Heading -->
    <h3
      class="mb-10 text-center text-[42px] leading-none font-bold text-white
             min-[810px]:text-[74px]
             min-[1080px]:text-left min-[1080px]:text-[90px]"
    >
      EDUCATION
    </h3>

    <div class="space-y-16">
      <div v-for="edu in educationData" :key="edu.institution" class="group px-4 min-[810px]:px-6">

        <!-- Institution & Duration -->
        <div class="flex flex-col md:flex-row md:justify-between md:items-baseline gap-4">
          <h4
            class="text-3xl font-bold tracking-tight text-slate-100"
          >
            {{ edu.institution }}
          </h4>

          <span class="text-sm font-medium uppercase tracking-wider text-slate-500 shrink-0">
            {{ edu.duration }}
          </span>
        </div>

        <!-- Faculty -->
        <p
          v-if="edu.faculty"
          class="mt-3 text-xl font-medium tracking-tight text-slate-300"
        >
          {{ edu.faculty }}
        </p>

        <!-- Degree -->
        <p class="mt-3 text-lg font-normal italic leading-relaxed text-slate-400">
          {{ edu.degree }}
        </p>

        <!-- Location -->
        <p class="mt-2 flex items-center gap-2 text-base text-slate-500">
          {{ edu.location }}
        </p>

        <!-- Details -->
        <ul
          v-if="edu.details && edu.details.length"
          class="mt-4 ml-1 space-y-4 border-l-2 border-slate-800 pl-6"
        >
          <li
            v-for="detail in edu.details"
            :key="detail"
            class="text-base leading-relaxed text-slate-400"
          >
            {{ detail }}
          </li>
        </ul>

      </div>
    </div>
  </section>
</template>
