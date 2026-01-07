<script setup lang="ts">
import { educationData } from '../data/education'
</script>

<template>
  <section id="education" class="mb-48 scroll-mt-24">
    <h3 class=" text-xl text-slate-100 font-bold mb-12 uppercase tracking-[0.2em]">
      Education
    </h3>
    
    <div class="space-y-16">
      <div v-for="edu in educationData" :key="edu.institution" class="group">
        
        <div class="flex flex-col md:flex-row md:justify-between md:items-baseline gap-4">
          <h4 class="text-3xl text-slate-100 font-bold group-hover:text-sky-400 transition-colors tracking-tight">
            {{ edu.institution }}
          </h4>
          <span class="text-base font-bold uppercase tracking-wider text-slate-500 shrink-0">
            {{ edu.duration }}
          </span>
        </div>
        
        <p v-if="edu.faculty" class="text-xl text-slate-300 mt-2 font-medium tracking-tight">
          {{ edu.faculty }}
        </p>

        <p class="text-lg text-slate-400 mt-2 font-normal italic opacity-90">
          {{ edu.degree }}
        </p>
        
        <p class="text-slate-500 mt-2 text-base flex items-center gap-2">
          {{ edu.location }}
        </p>

        <ul v-if="edu.details && edu.details.length" class="mt-4 space-y-4 border-l-2 border-slate-800 pl-6 ml-1">
          <li v-for="detail in edu.details" :key="detail" class="text-slate-400 text-base leading-relaxed">
            {{ detail }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>