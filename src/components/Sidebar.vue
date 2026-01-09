<template>
    <aside class="lg:fixed lg:w-[30%] h-screen p-16 flex flex-col justify-between bg-slate-950 border-r border-slate-800">
        <div>
            <h1 class="text-6xl text-slate-100 font-bold tracking-tight">Apisit Liesmann</h1>
            <h2 class="text-4xl text-slate-400 mt-4 font-medium tracking-tight">Full Stack <br> Web Developer</h2>
            <p class="text-2xl text-slate-500 mt-4 leading-relaxed">Chiang Mai, Thailand</p>
        
            <nav class="mt-14 space-y-4">
                <a v-for="link in ['About', 'Education' ,'Tech Stack', 'Projects']" 
                :key="link"
                :href="`#${link.toLowerCase().replace(' ', '')}`" 
                class="block text-xl font-bold uppercase tracking-[0.2em] text-slate-500 hover:text-slate-100 transition-colors">
                {{ link }}
                </a>
            </nav>
        </div>

        <div class="flex gap-8">
            <a v-for="social in socials" 
                :key="social.name" 
                :href="social.url" 
                class="text-xl text-slate-400 hover:text-sky-400 transition-colors font-medium">
                {{ social.name }}
            </a>
        </div>
    </aside>
</template>

<script setup lang="ts">
    import { socials } from '../data/socials'
</script>