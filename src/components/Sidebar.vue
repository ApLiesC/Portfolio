
<template>
    <aside class="lg:fixed lg:w-110 h-screen p-10 flex flex-col justify-between border-r-2 border-[#1a1a1a] relative overflow-hidden">

        <LannaPixelBackground />

        <div class="relative z-10 mb-10">
            <h1 class="text-5xl text-slate-100 font-bold tracking-tight leading-[1.2]">Apisit Liesmann</h1>
            <h2 class="text-3xl text-slate-400 font-medium tracking-tight pt-4">Full Stack Web Developer</h2>
            <p class="text-3xl text-slate-600 font-medium leading-relaxed pt-2">Thailand</p>
        </div>

        <nav class="relative z-10 grow flex items-center">
            <div class="space-y-4 w-full">
                <a v-for="link in ['About', 'Education' ,'Tech Stack', 'Projects']"
                :key="link"
                :href="`#${link.toLowerCase().replace(' ', '')}`"
                class="block text-2xl font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-slate-100 transition-colors">
                {{ link }}
                </a>
            </div>
        </nav>

        <div class="relative z-10 flex flex-col gap-4 pt-10">
            <a v-for="social in socials"
                :key="social.name"
                :href="social.url"
                class="text-2xl text-slate-400 hover:text-slate-100 font-medium transition-colors">
                {{ social.name }}
            </a>
        </div>
    </aside>
</template>

<script setup lang="ts">
    import { socials } from '../data/socials'
    import LannaPixelBackground from '../assets/LannaPixelBackground.vue'
</script>
