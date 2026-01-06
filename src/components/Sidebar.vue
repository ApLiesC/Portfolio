<template>
  <aside class="lg:fixed lg:w-1/4 h-screen p-12 flex flex-col justify-between bg-slate-950 border-r border-slate-800">
    <div>
      <h1 class="text-4xl font-bold text-slate-100 tracking-tight">Name</h1>
      <h2 class="text-xl text-slate-400 mt-2 font-medium">Role</h2>
      <p class="text-slate-500 mt-4 leading-relaxed">Location</p>
      
      <nav class="mt-16 space-y-4">
        <a href="#about" class="block text-sm font-bold uppercase tracking-widest text-slate-500 hover:text-slate-100 transition-colors">About</a>
        <a href="#tech" class="block text-sm font-bold uppercase tracking-widest text-slate-500 hover:text-slate-100 transition-colors">Tech Stack</a>
        <a href="#projects" class="block text-sm font-bold uppercase tracking-widest text-slate-500 hover:text-slate-100 transition-colors">Projects</a>
      </nav>
    </div>

    <div class="flex gap-4">
      <a v-for="social in socials" :key="social.name" :href="social.url" class="text-slate-400 hover:text-sky-400 transition-colors">
        {{ social.name }}
      </a>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { socials } from '../data/portfolio'
</script>