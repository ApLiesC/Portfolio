<script setup lang="ts">
import { educationData } from '../data/education'
</script>

<template>
  <section id="education" class="mb-40 text-ivory">
    <h3 class="gutter font-display text-[clamp(5rem,14vw,15rem)] leading-none uppercase">
      Education
    </h3>

    <ul class="mt-2 md:mt-4">
      <li
        v-for="edu in educationData"
        :key="edu.institution"
        class="gutter border-b border-white/20 py-8"
      >
        <!-- Institution: Full width -->
        <h4 class="type-title">{{ edu.institution }}</h4>

        <!-- Academic information -->
        <div
          class="mt-5 grid grid-cols-1 items-start gap-y-4
                 md:grid-cols-[minmax(0,2fr)_minmax(0,2.5fr)] md:gap-x-8
                 min-[1080px]:gap-x-10"
        >
          <!-- Degree, faculty and metadata -->
          <div class="min-w-0">
            <p
              v-if="edu.degree"
              class="font-body text-[clamp(1.2rem,1.5vw,1.6rem)] font-medium leading-snug text-pretty"
            >
              {{ edu.degree }}
            </p>

            <p v-if="edu.faculty" class="type-body mt-1 text-ivory/60">
              {{ edu.faculty }}
            </p>

            <p
              v-if="edu.duration || edu.location"
              class="mt-3 font-body text-[clamp(0.9rem,1vw,1.05rem)] leading-normal text-ivory/55"
            >
              {{ [edu.duration, edu.location].filter(Boolean).join(' · ') }}
            </p>
          </div>

          <!-- Additional details -->
          <ul v-if="edu.details?.length" class="type-body min-w-0 list-disc space-y-1 pl-5">
            <li v-for="detail in edu.details" :key="detail">{{ detail }}</li>
          </ul>
        </div>

        <!-- Selected courses -->
        <div v-if="edu.courses?.length" class="mt-8">
          <h5 class="type-body mb-3 font-medium">Selected Courses</h5>

          <ul class="type-body grid grid-cols-1 gap-x-8 gap-y-2 text-ivory/60 sm:grid-cols-2 lg:grid-cols-3">
            <li v-for="course in edu.courses" :key="course" class="min-w-0">
              {{ course }}
            </li>
          </ul>
        </div>
      </li>
    </ul>
  </section>
</template>