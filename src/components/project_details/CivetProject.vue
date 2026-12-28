<script setup lang="ts">
import { nextTick } from 'vue'
import type { Project } from '../../data/projects'
import { civetProjectContent } from '../../data/project-details/civet'

const emit = defineEmits<{
  close: []
}>()

defineProps<{
  project: Project
}>()

async function backToProjects() {
  emit('close')

  await nextTick()

  const element = document.getElementById('projects')

  if (!element) return

  const top = element.getBoundingClientRect().top + window.scrollY

  window.scrollTo(0, top)
}
</script>

<template>
  <div class="w-full bg-[#111111]">

    <!-- Sticky Top Navigation -->
    <div class="sticky top-0 z-100 h-0 w-full">

      <!-- Fade Background -->
      <div
        class="absolute inset-x-0 top-0 h-52
              bg-linear-to-b
              from-[#111111] via-[#111111]/75 to-transparent
              backdrop-blur-md
              pointer-events-none
              mask-[linear-gradient(to_bottom,black_0%,black_25%,transparent_100%)]"
      ></div>
      <!-- Back Button -->
      <div class="relative px-10 pt-8 md:px-20 md:pt-10 lg:px-28">
        <button
          @click="backToProjects"
          class="group inline-flex items-center gap-2.5
                 rounded-full border border-white/15
                 bg-white/[0.08] px-5 py-3
                 text-white shadow-lg shadow-black/20
                 backdrop-blur-xl
                 transition-all duration-300
                 hover:border-white/30
                 hover:bg-white/[0.14]
                 hover:shadow-[0_0_18px_rgba(209,75,81,0.12)]"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="h-5 w-5 transition-transform duration-300 group-hover:rotate-90"
          >
            <path d="M18 6L6 18" />
            <path d="M6 6l12 12" />
          </svg>

          <span class="text-sm font-semibold tracking-wide">
            Close
          </span>
        </button>
      </div>
    </div>

    <!-- Hero Section -->
    <section
      class="relative min-h-screen w-full bg-[#191919] flex items-end p-10 md:p-20 lg:p-28"
    >

      <h1
        class="text-6xl md:text-8xl lg:text-[128px] font-bold text-white leading-[1.1] tracking-tight"
      >
        Large Spotted Civet
        <br />
        Monitoring System
      </h1>
    </section>


    <!-- 01: The Problem -->
    <section class="w-full px-10 md:px-20 lg:px-28 pt-24 md:pt-32 pb-24 md:pb-32">

      <!-- Section Introduction -->
      <h2 class="text-5xl md:text-6xl lg:text-7xl font-semibold text-white tracking-tight">
        {{ civetProjectContent.problem.number }}
        {{ civetProjectContent.problem.title }}
      </h2>

      <div class="mt-8 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
        <p
          v-for="(paragraph, index) in civetProjectContent.problem.description"
          :key="index"
        >
          {{ paragraph }}
        </p>
      </div>


      <!-- Data Collection -->
      <div class="mt-16 md:mt-24">

        <h3 class="text-3xl md:text-4xl lg:text-5xl font-semibold text-white tracking-tight">
          {{ civetProjectContent.animal.dataCollection.heading }}
        </h3>

        <div class="mt-6 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
          <p
            v-for="(paragraph, index) in civetProjectContent.animal.dataCollection.description"
            :key="index"
          >
            {{ paragraph }}
          </p>
        </div>

        <!-- Data Collection Types -->
        <div class="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">

          <div
            v-for="(recordType, index) in civetProjectContent.animal.dataCollection.recordTypes"
            :key="recordType.number"
            class="p-6 md:p-8"
            :class="index === 0 ? 'bg-[#343434]' : 'bg-[#242424]'"
          >

            <h4 class="text-xl md:text-2xl font-semibold text-white">
              {{ recordType.name }}
            </h4>

            <p class="mt-4 text-base md:text-lg leading-relaxed text-slate-400">
              {{ recordType.description }}
            </p>

            <!-- Record Pills -->
            <div class="mt-6 flex flex-wrap gap-2">
              <span
                v-for="record in recordType.records"
                :key="record.name"
                class="px-3 py-1.5 bg-white/5 border border-white/10
                       text-sm text-slate-300 whitespace-nowrap"
              >
                {{ record.name }}
              </span>
            </div>

          </div>

        </div>

        <!-- Recording Table Image -->
        <div
          class="mt-8 w-full aspect-[4/1] bg-[#242424] border border-[#343434]
                 flex items-center justify-center"
        >
          <span class="text-sm text-slate-500">
            Recording Table Image
          </span>
        </div>

      </div>

    </section>


    <!-- 02: Understanding the Animal -->
    <section class="w-full px-10 md:px-20 lg:px-28 pt-24 md:pt-32 pb-24 md:pb-32">

      <!-- Section Introduction -->
      <h2 class="text-5xl md:text-6xl lg:text-7xl font-semibold text-white tracking-tight">
        {{ civetProjectContent.animal.number }}
        {{ civetProjectContent.animal.title }}
      </h2>

      <div class="mt-8 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
        <p
          v-for="(paragraph, index) in civetProjectContent.animal.understanding.description"
          :key="index"
        >
          {{ paragraph }}
        </p>
      </div>


      <!-- Behavior Gallery -->
      <div class="mt-16 flex flex-col gap-12">

        <div
          v-for="category in civetProjectContent.animal.understanding.categories"
          :key="category.name"
          class="flex flex-col gap-6"
        >

          <!-- Category Heading -->
          <h3 class="text-2xl md:text-3xl font-semibold tracking-tight text-white">
            {{ category.name }}
          </h3>

          <!-- Behavior Grid -->
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-4 gap-y-8">

            <div
              v-for="(behavior, index) in category.behaviors"
              :key="index"
              class="flex flex-col gap-3"
            >

              <!-- Image Placeholder -->
              <div
                class="w-full aspect-[4/3] bg-[#242424] border border-[#343434]
                       flex items-center justify-center"
              >
                <span class="text-sm text-slate-500">
                  Image {{ String(index + 1).padStart(2, '0') }}
                </span>
              </div>

              <!-- Behavior Name -->
              <span class="text-base md:text-lg leading-snug text-slate-300">
                {{ behavior }}
              </span>

            </div>

          </div>

        </div>

      </div>


      <!-- System Outputs -->
      <div class="mt-16 md:mt-24">

        <h3 class="text-3xl md:text-4xl lg:text-5xl font-semibold text-white tracking-tight">
          {{ civetProjectContent.animal.systemOutputs.heading }}
        </h3>

        <div class="mt-6 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
          <p
            v-for="(paragraph, index) in civetProjectContent.animal.systemOutputs.description"
            :key="index"
          >
            {{ paragraph }}
          </p>
        </div>

        <!-- Detected Behaviors -->
        <div class="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">

          <div
            v-for="(behavior, index) in civetProjectContent.animal.systemOutputs.behaviors"
            :key="behavior.name"
            class="bg-[#242424] p-6 md:p-8"
          >

            <h4 class="text-xl md:text-2xl font-semibold text-white">
              <span class="mr-3 text-[#d14b51]">
                0{{ index + 1 }}
              </span>
              {{ behavior.name }}
            </h4>

            <p class="mt-4 text-base md:text-lg leading-relaxed text-slate-400">
              {{ behavior.description }}
            </p>

          </div>

        </div>

      </div>

    </section>


    <!-- 03: Building the Dataset -->
    <section class="w-full px-10 md:px-20 lg:px-28 pt-24 md:pt-32 pb-24 md:pb-32">

      <!-- Section Introduction -->
      <h2 class="text-5xl md:text-6xl lg:text-7xl font-semibold text-white tracking-tight">
        {{ civetProjectContent.buildingDataset.number }}
        {{ civetProjectContent.buildingDataset.title }}
      </h2>


      <!-- 3.1 Understanding the Available Footage -->
      <div class="mt-16 md:mt-24">

        <!-- Subsection Heading -->
        <h3 class="text-3xl md:text-4xl lg:text-5xl font-semibold text-white tracking-tight">
          {{ civetProjectContent.buildingDataset.availableFootage.heading }}
        </h3>

        <!-- First Two Paragraphs -->
        <div class="mt-6 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
          <p
            v-for="(paragraph, index) in civetProjectContent.buildingDataset.availableFootage.description.slice(0, 2)"
            :key="index"
          >
            {{ paragraph }}
          </p>
        </div>


        <!-- CCTV Camera Views -->
        <div class="mt-10">

          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">

            <div
              v-for="(camera, index) in civetProjectContent.buildingDataset.availableFootage.cameraViews"
              :key="camera"
              class="flex flex-col gap-3"
            >

              <!-- Camera Image Placeholder -->
              <div
                class="w-full aspect-[4/3] bg-[#242424] border border-[#343434]
                      flex items-center justify-center"
              >
                <span class="text-sm text-slate-500">
                  Camera View {{ String(index + 1).padStart(2, '0') }}
                </span>
              </div>

              <span class="text-base md:text-lg text-slate-300">
                {{ camera }}
              </span>

            </div>

          </div>

        </div>


        <!-- Lighting Conditions -->
        <div class="mt-10">

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div
              v-for="(condition, index) in civetProjectContent.buildingDataset.availableFootage.lightingConditions"
              :key="condition"
              class="flex flex-col gap-3"
            >

              <!-- Footage Image Placeholder -->
              <div
                class="w-full aspect-[16/7] border border-[#343434] flex items-center justify-center"
                :class="index === 0 ? 'bg-[#343434]' : 'bg-[#191919]'"
              >
                <span class="text-sm text-slate-500">
                  {{ condition }}
                </span>
              </div>

              <span class="text-base md:text-lg text-slate-300">
                {{ condition }}
              </span>

            </div>

          </div>

        </div>


        <!-- Final Paragraph -->
        <p class="mt-8 max-w-3xl text-lg md:text-xl leading-relaxed text-slate-300">
          {{ civetProjectContent.buildingDataset.availableFootage.description[2] }}
        </p>

      </div>


      <!-- 3.2 Preparing the Video Clips -->
      <div class="mt-16 md:mt-24">

        <!-- Subsection Heading -->
        <h3 class="text-3xl md:text-4xl lg:text-5xl font-semibold text-white tracking-tight">
          {{ civetProjectContent.buildingDataset.preparingClips.heading }}
        </h3>

        <!-- Description -->
        <div class="mt-6 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
          <p
            v-for="(paragraph, index) in civetProjectContent.buildingDataset.preparingClips.description"
            :key="index"
          >
            {{ paragraph }}
          </p>
        </div>

      </div>


      <!-- 3.3 Preparing the civet detection dataset -->
      <div class="mt-16 md:mt-24">
        <h3 class="text-3xl md:text-4xl lg:text-5xl font-semibold text-white tracking-tight">
          {{ civetProjectContent.buildingDataset.imageDataset.heading }}
        </h3>

        <!-- A. Frame extraction -->
        <div class="mt-12">
          <div class="flex items-baseline gap-4">
            <span class="text-2xl md:text-3xl font-semibold tracking-tight text-[#d14b51]">
              {{ civetProjectContent.buildingDataset.imageDataset.frameExtraction.label }}
            </span>

            <h4 class="text-2xl md:text-3xl font-semibold tracking-tight text-white">
              {{ civetProjectContent.buildingDataset.imageDataset.frameExtraction.title }}
            </h4>
          </div>

          <div class="mt-4 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
            <p
              v-for="(paragraph, index) in civetProjectContent.buildingDataset.imageDataset.frameExtraction.description"
              :key="index"
            >
              {{ paragraph }}
            </p>
          </div>
        </div>

        <!-- B. Frame selection -->
        <div class="mt-12">
          <div class="flex items-baseline gap-4">
            <span class="text-2xl md:text-3xl font-semibold tracking-tight text-[#d14b51]">
              {{ civetProjectContent.buildingDataset.imageDataset.frameSelection.label }}
            </span>

            <h4 class="text-2xl md:text-3xl font-semibold tracking-tight text-white">
              {{ civetProjectContent.buildingDataset.imageDataset.frameSelection.title }}
            </h4>
          </div>

          <div class="mt-4 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
            <p
              v-for="(paragraph, index) in civetProjectContent.buildingDataset.imageDataset.frameSelection.description"
              :key="index"
            >
              {{ paragraph }}
            </p>
          </div>
        </div>

        <!-- C. Image enhancement -->
        <div class="mt-12">
          <div class="flex items-baseline gap-4">
            <span class="text-2xl md:text-3xl font-semibold tracking-tight text-[#d14b51]">
              {{ civetProjectContent.buildingDataset.imageDataset.imageEnhancement.label }}
            </span>

            <h4 class="text-2xl md:text-3xl font-semibold tracking-tight text-white">
              {{ civetProjectContent.buildingDataset.imageDataset.imageEnhancement.title }}
            </h4>
          </div>

          <div class="mt-4 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
            <p
              v-for="(paragraph, index) in civetProjectContent.buildingDataset.imageDataset.imageEnhancement.description"
              :key="index"
            >
              {{ paragraph }}
            </p>
          </div>

          <!-- Enhancement techniques -->
          <div class="mt-8 max-w-5xl divide-y divide-[#343434] border-y border-[#343434]">
            <div
              v-for="technique in civetProjectContent.buildingDataset.imageDataset.imageEnhancement.techniques"
              :key="technique.name"
              class="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-1 md:gap-6 py-4"
            >
              <h5 class="text-base md:text-lg font-medium text-white">
                {{ technique.name }}
              </h5>

              <p class="text-base md:text-lg leading-relaxed text-slate-400">
                {{ technique.description }}
              </p>
            </div>
          </div>

          <!-- Before and after comparison -->
          <div class="mt-10">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p class="mb-3 text-base md:text-lg font-medium text-white">
                  Before enhancement
                </p>

                <div class="aspect-video bg-[#242424] border border-[#343434] flex items-center justify-center">
                  <span class="text-sm text-slate-500">Original CCTV frame</span>
                </div>
              </div>

              <div>
                <p class="mb-3 text-base md:text-lg font-medium text-white">
                  After enhancement
                </p>

                <div class="aspect-video bg-[#242424] border border-[#343434] flex items-center justify-center">
                  <span class="text-sm text-slate-500">Enhanced CCTV frame</span>
                </div>
              </div>
            </div>
          </div>

          <div class="mt-6 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
            <p
              v-for="(paragraph, index) in civetProjectContent.buildingDataset.imageDataset.imageEnhancement.comparisonDescription"
              :key="index"
            >
              {{ paragraph }}
            </p>
          </div>
        </div>

        <!-- D. Annotation -->
        <div class="mt-12">
          <div class="flex items-baseline gap-4">
            <span class="text-2xl md:text-3xl font-semibold tracking-tight text-[#d14b51]">
              {{ civetProjectContent.buildingDataset.imageDataset.annotation.label }}
            </span>

            <h4 class="text-2xl md:text-3xl font-semibold tracking-tight text-white">
              {{ civetProjectContent.buildingDataset.imageDataset.annotation.title }}
            </h4>
          </div>

          <div class="mt-4 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
            <p
              v-for="(paragraph, index) in civetProjectContent.buildingDataset.imageDataset.annotation.description"
              :key="index"
            >
              {{ paragraph }}
            </p>
          </div>

          <!-- Annotation classes -->
          <div class="mt-8 max-w-5xl divide-y divide-[#343434] border-y border-[#343434]">
            <div
              v-for="item in civetProjectContent.buildingDataset.imageDataset.annotation.classes"
              :key="item.name"
              class="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-1 md:gap-6 py-4"
            >
              <h5 class="text-base md:text-lg font-medium text-white">
                {{ item.name }}
              </h5>

              <p class="text-base md:text-lg leading-relaxed text-slate-400">
                {{ item.description }}
              </p>
            </div>
          </div>

          <div class="mt-6 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
            <p
              v-for="(paragraph, index) in civetProjectContent.buildingDataset.imageDataset.annotation.conclusion"
              :key="index"
            >
              {{ paragraph }}
            </p>
          </div>
        </div>

        <!-- E. Dataset splitting and export -->
        <div class="mt-12">
          <div class="flex items-baseline gap-4">
            <span class="text-2xl md:text-3xl font-semibold tracking-tight text-[#d14b51]">
              {{ civetProjectContent.buildingDataset.imageDataset.datasetExport.label }}
            </span>

            <h4 class="text-2xl md:text-3xl font-semibold tracking-tight text-white">
              {{ civetProjectContent.buildingDataset.imageDataset.datasetExport.title }}
            </h4>
          </div>

          <div class="mt-4 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
            <p
              v-for="(paragraph, index) in civetProjectContent.buildingDataset.imageDataset.datasetExport.description"
              :key="index"
            >
              {{ paragraph }}
            </p>
          </div>

          <!-- Dataset split summary -->
          <div class="mt-8 max-w-5xl">
            <h5 class="text-xl md:text-2xl font-semibold text-white mb-4">
              Dataset distribution
            </h5>

            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="border-y border-[#343434] text-sm md:text-base text-slate-400">
                    <th class="py-4 pr-6 font-medium">Split</th>
                    <th class="py-4 px-6 font-medium">Number of images</th>
                    <th class="py-4 pl-6 font-medium">Percentage</th>
                  </tr>
                </thead>

                <tbody>
                  <tr
                    v-for="item in [
                      { name: 'Training', data: civetProjectContent.buildingDataset.imageDataset.datasetExport.splitSummary.training },
                      { name: 'Validation', data: civetProjectContent.buildingDataset.imageDataset.datasetExport.splitSummary.validation },
                      { name: 'Test', data: civetProjectContent.buildingDataset.imageDataset.datasetExport.splitSummary.test },
                    ]"
                    :key="item.name"
                    class="border-b border-[#343434] text-base md:text-lg text-slate-300"
                  >
                    <td class="py-4 pr-6">{{ item.name }}</td>
                    <td class="py-4 px-6 tabular-nums">
                      {{ item.data.count ?? '—' }}
                    </td>
                    <td class="py-4 pl-6 tabular-nums">
                      {{ item.data.percentage !== null ? `${item.data.percentage}%` : '—' }}
                    </td>
                  </tr>

                  <tr class="text-base md:text-lg font-medium text-white">
                    <td class="py-4 pr-6">Total</td>
                    <td class="py-4 px-6 tabular-nums">
                      {{ civetProjectContent.buildingDataset.imageDataset.datasetExport.splitSummary.total ?? '—' }}
                    </td>
                    <td class="py-4 pl-6 tabular-nums">
                      {{ civetProjectContent.buildingDataset.imageDataset.datasetExport.splitSummary.total !== null ? '100%' : '—' }}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="mt-6 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
            <p
              v-for="(paragraph, index) in civetProjectContent.buildingDataset.imageDataset.datasetExport.conclusion"
              :key="index"
            >
              {{ paragraph }}
            </p>
          </div>
        </div>
      </div>


      <!-- 3.4 Preparing the behavior classification dataset -->
      <div class="mt-16 md:mt-24">
        <h3 class="text-3xl md:text-4xl lg:text-5xl font-semibold text-white tracking-tight">
          {{ civetProjectContent.buildingDataset.behaviorClassification.heading }}
        </h3>

        <!-- A. Cropping the civet -->
        <div class="mt-12">
          <div class="flex items-baseline gap-4">
            <span class="text-2xl md:text-3xl font-semibold tracking-tight text-[#d14b51]">
              {{ civetProjectContent.buildingDataset.behaviorClassification.cropping.label }}
            </span>

            <h4 class="text-2xl md:text-3xl font-semibold tracking-tight text-white">
              {{ civetProjectContent.buildingDataset.behaviorClassification.cropping.title }}
            </h4>
          </div>

          <div class="mt-4 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
            <p
              v-for="(paragraph, index) in civetProjectContent.buildingDataset.behaviorClassification.cropping.description"
              :key="index"
            >
              {{ paragraph }}
            </p>
          </div>
        </div>


        
        <!-- B. Assigning behavior labels -->
        <div class="mt-12">
          <div class="flex items-baseline gap-4">
            <span class="text-2xl md:text-3xl font-semibold tracking-tight text-[#d14b51]">
              {{ civetProjectContent.buildingDataset.behaviorClassification.labeling.label }}
            </span>

            <h4 class="text-2xl md:text-3xl font-semibold tracking-tight text-white">
              {{ civetProjectContent.buildingDataset.behaviorClassification.labeling.title }}
            </h4>
          </div>

          <div class="mt-4 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
            <p>
              {{ civetProjectContent.buildingDataset.behaviorClassification.labeling.description[0] }}
            </p>
          </div>


          <!-- Behavior examples -->
          <div class="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl">
            <div
              v-for="item in civetProjectContent.buildingDataset.behaviorClassification.labeling.classes"
              :key="item.name"
              class="flex items-stretch gap-3"
            >
              <!-- Cropped image -->
              <div class="w-28 md:w-32 shrink-0 aspect-square bg-[#242424] border border-[#343434] flex items-center justify-center">
                <span class="text-xs text-slate-500 text-center px-2">
                  {{ item.name }} crop
                </span>
              </div>

              <!-- Behavior label -->
              <div class="flex-1 min-w-0 bg-[#242424] p-3 flex flex-col justify-center">
                <h5 class="text-base text-white font-medium">
                  {{ item.name }}
                </h5>

                <p class="mt-1 text-sm leading-relaxed text-slate-400">
                  {{ item.description }}
                </p>
              </div>
            </div>
          </div>

          <!-- Locomotion note -->
          <div class="mt-6 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
            <p>
              {{ civetProjectContent.buildingDataset.behaviorClassification.labeling.note }}
            </p>
          </div>
        </div>

        <!-- C. Dataset splitting -->
        <div class="mt-12">
          <div class="flex items-baseline gap-4">
            <span class="text-2xl md:text-3xl font-semibold tracking-tight text-[#d14b51]">
              {{ civetProjectContent.buildingDataset.behaviorClassification.datasetSplit.label }}
            </span>

            <h4 class="text-2xl md:text-3xl font-semibold tracking-tight text-white">
              {{ civetProjectContent.buildingDataset.behaviorClassification.datasetSplit.title }}
            </h4>
          </div>

          <div class="mt-4 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
            <p
              v-for="(paragraph, index) in civetProjectContent.buildingDataset.behaviorClassification.datasetSplit.description"
              :key="index"
            >
              {{ paragraph }}
            </p>
          </div>
        </div>

        <!-- D. Dataset export -->
        <div class="mt-12">
          <div class="flex items-baseline gap-4">
            <span class="text-2xl md:text-3xl font-semibold tracking-tight text-[#d14b51]">
              {{ civetProjectContent.buildingDataset.behaviorClassification.datasetExport.label }}
            </span>

            <h4 class="text-2xl md:text-3xl font-semibold tracking-tight text-white">
              {{ civetProjectContent.buildingDataset.behaviorClassification.datasetExport.title }}
            </h4>
          </div>

          <div class="mt-4 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
            <p
              v-for="(paragraph, index) in civetProjectContent.buildingDataset.behaviorClassification.datasetExport.description"
              :key="index"
            >
              {{ paragraph }}
            </p>
          </div>

          <!-- Dataset distribution -->
          <div class="mt-8 max-w-5xl">
            <h5 class="text-xl md:text-2xl font-semibold text-white mb-4">
              Dataset distribution
            </h5>

            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="border-y border-[#343434] text-sm md:text-base text-slate-400">
                    <th class="py-4 pr-6 font-medium">Split</th>
                    <th class="py-4 px-6 font-medium">Number of images</th>
                    <th class="py-4 pl-6 font-medium">Percentage</th>
                  </tr>
                </thead>

                <tbody>
                  <tr
                    v-for="item in [
                      { name: 'Training', data: civetProjectContent.buildingDataset.behaviorClassification.datasetExport.splitSummary.training },
                      { name: 'Validation', data: civetProjectContent.buildingDataset.behaviorClassification.datasetExport.splitSummary.validation },
                      { name: 'Test', data: civetProjectContent.buildingDataset.behaviorClassification.datasetExport.splitSummary.test },
                    ]"
                    :key="item.name"
                    class="border-b border-[#343434] text-base md:text-lg text-slate-300"
                  >
                    <td class="py-4 pr-6">{{ item.name }}</td>
                    <td class="py-4 px-6 tabular-nums">
                      {{ item.data.count ?? '—' }}
                    </td>
                    <td class="py-4 pl-6 tabular-nums">
                      {{ item.data.percentage !== null ? `${item.data.percentage}%` : '—' }}
                    </td>
                  </tr>

                  <tr class="text-base md:text-lg font-medium text-white">
                    <td class="py-4 pr-6">Total</td>
                    <td class="py-4 px-6 tabular-nums">
                      {{ civetProjectContent.buildingDataset.behaviorClassification.datasetExport.splitSummary.total ?? '—' }}
                    </td>
                    <td class="py-4 pl-6 tabular-nums">
                      {{ civetProjectContent.buildingDataset.behaviorClassification.datasetExport.splitSummary.total !== null ? '100%' : '—' }}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="mt-6 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
            <p
              v-for="(paragraph, index) in civetProjectContent.buildingDataset.behaviorClassification.datasetExport.conclusion"
              :key="index"
            >
              {{ paragraph }}
            </p>
          </div>
        </div>
      </div>

    </section>


    <!-- 04: Teaching the AI -->
    <section class="w-full px-10 md:px-20 lg:px-28 pt-24 md:pt-32 pb-24 md:pb-32">

      <!-- Section Introduction -->
      <h2 class="text-5xl md:text-6xl lg:text-7xl font-semibold text-white tracking-tight">
        {{ civetProjectContent.teachingAI.number }}
        {{ civetProjectContent.teachingAI.title }}
      </h2>

      <div class="mt-8 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
        <p
          v-for="(paragraph, index) in civetProjectContent.teachingAI.description"
          :key="index"
        >
          {{ paragraph }}
        </p>
      </div>


      <!-- 01: Civet and Food Tray Detection -->
      <div class="mt-16 md:mt-24">

        <!-- Subsection Heading -->
        <h3 class="text-3xl md:text-4xl lg:text-5xl font-semibold text-white tracking-tight">
          {{ civetProjectContent.teachingAI.detection.heading }}
        </h3>

        <!-- Model -->
        <div class="mt-8">
          <p class="text-sm text-slate-500 uppercase tracking-wider">
            Model
          </p>
          <div class="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h4 class="text-2xl md:text-3xl font-semibold tracking-tight text-white">
              {{ civetProjectContent.teachingAI.detection.model }}
            </h4>
            <span class="text-base md:text-lg text-slate-400">
              {{ civetProjectContent.teachingAI.detection.modelType }}
            </span>
          </div>
        </div>

        <!-- Description -->
        <div class="mt-6 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
          <p
            v-for="(paragraph, index) in civetProjectContent.teachingAI.detection.description"
            :key="index"
          >
            {{ paragraph }}
          </p>
        </div>

        <!-- Training Configuration -->
        <div class="mt-12 max-w-5xl">
          <h4 class="text-xl md:text-2xl font-semibold text-white">
            Training configuration
          </h4>

          <div class="mt-4 divide-y divide-[#343434] border-y border-[#343434]">
            <div
              v-for="item in civetProjectContent.teachingAI.detection.trainingConfig"
              :key="item.setting"
              class="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-1 md:gap-6 py-4"
            >
              <span class="text-base md:text-lg text-slate-400">
                {{ item.setting }}
              </span>
              <span class="text-base md:text-lg text-white">
                {{ item.value }}
              </span>
            </div>
          </div>
        </div>

        <!-- Detection Performance -->
        <div class="mt-12 max-w-5xl">
          <h4 class="text-xl md:text-2xl font-semibold text-white">
            {{ civetProjectContent.teachingAI.detection.performance.heading }}
          </h4>

          <div class="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div
              v-for="metric in civetProjectContent.teachingAI.detection.performance.metrics"
              :key="metric.name"
              class="bg-[#242424] p-4"
            >
              <p class="text-sm text-slate-400">
                {{ metric.name }}
              </p>
              <p class="mt-2 text-2xl md:text-3xl font-semibold tracking-tight text-white">
                {{ metric.value }}
              </p>
            </div>
          </div>
        </div>
      </div>


      <!-- 02: Behavior Classification -->
      <div class="mt-16 md:mt-24">

        <!-- Subsection Heading -->
        <h3 class="text-3xl md:text-4xl lg:text-5xl font-semibold text-white tracking-tight">
          {{ civetProjectContent.teachingAI.classification.heading }}
        </h3>

        
        <!-- Model -->
        <div class="mt-8">
          <p class="text-sm text-slate-500 uppercase tracking-wider">
            Model
          </p>
          <div class="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h4 class="text-2xl md:text-3xl font-semibold tracking-tight text-white">
              {{ civetProjectContent.teachingAI.classification.model }}
            </h4>
            <span class="text-base md:text-lg text-slate-400">
              {{ civetProjectContent.teachingAI.classification.modelType }}
            </span>
          </div>
        </div>

        <!-- Description -->
        <div class="mt-6 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
          <p
            v-for="(paragraph, index) in civetProjectContent.teachingAI.classification.description.slice(0, 2)"
            :key="index"
          >
            {{ paragraph }}
          </p>
        </div>

        <!-- Behavior Classes -->
        <div class="mt-8 max-w-5xl divide-y divide-[#343434] border-y border-[#343434]">
          <div
            v-for="item in civetProjectContent.teachingAI.classification.classes"
            :key="item.name"
            class="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-1 md:gap-6 py-4"
          >
            <h5 class="text-base md:text-lg font-medium text-white">
              {{ item.name }}
            </h5>
            <p class="text-base md:text-lg leading-relaxed text-slate-400">
              {{ item.description }}
            </p>
          </div>
        </div>

        <!-- Remaining Description -->
        <div class="mt-6 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
          <p
            v-for="(paragraph, index) in civetProjectContent.teachingAI.classification.description.slice(2)"
            :key="index"
          >
            {{ paragraph }}
          </p>
        </div>

        <!-- Training Configuration -->
        <div class="mt-12 max-w-5xl">
          <h4 class="text-xl md:text-2xl font-semibold text-white">
            Training configuration
          </h4>

          <div class="mt-4 divide-y divide-[#343434] border-y border-[#343434]">
            <div
              v-for="item in civetProjectContent.teachingAI.classification.trainingConfig"
              :key="item.setting"
              class="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-1 md:gap-6 py-4"
            >
              <span class="text-base md:text-lg text-slate-400">
                {{ item.setting }}
              </span>
              <span class="text-base md:text-lg text-white">
                {{ item.value }}
              </span>
            </div>
          </div>
        </div>

        <!-- Classification Performance -->
        <div class="mt-12 max-w-5xl">
          <h4 class="text-xl md:text-2xl font-semibold text-white">
            {{ civetProjectContent.teachingAI.classification.performance.heading }}
          </h4>

          <div class="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div
              v-for="metric in civetProjectContent.teachingAI.classification.performance.metrics"
              :key="metric.name"
              class="bg-[#242424] p-4"
            >
              <p class="text-sm text-slate-400">
                {{ metric.name }}
              </p>
              <p class="mt-2 text-2xl md:text-3xl font-semibold tracking-tight text-white">
                {{ metric.value }}
              </p>
            </div>
          </div>
        </div>
      </div>

    </section>


    <!-- 05: Connecting Everything -->
    <section class="w-full px-10 md:px-20 lg:px-28 pt-24 md:pt-32 pb-24 md:pb-32">

      <!-- Section Introduction -->
      <h2 class="text-5xl md:text-6xl lg:text-7xl font-semibold text-white tracking-tight">
        {{ civetProjectContent.connectingEverything.number }}
        {{ civetProjectContent.connectingEverything.title }}
      </h2>

      <div class="mt-8 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
        <p
          v-for="(paragraph, index) in civetProjectContent.connectingEverything.description"
          :key="index"
        >
          {{ paragraph }}
        </p>
      </div>


      <!-- 5.1 Processing CCTV Footage -->
      <div class="mt-16 md:mt-24">

        <h3 class="text-3xl md:text-4xl lg:text-5xl font-semibold text-white tracking-tight">
          {{ civetProjectContent.connectingEverything.processingFootage.heading }}
        </h3>

        <div class="mt-6 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
          <p
            v-for="(paragraph, index) in civetProjectContent.connectingEverything.processingFootage.description"
            :key="index"
          >
            {{ paragraph }}
          </p>
        </div>

      </div>


      <!-- 5.2 Detecting the Civet and Food Tray -->
      <div class="mt-16 md:mt-24">

        <h3 class="text-3xl md:text-4xl lg:text-5xl font-semibold text-white tracking-tight">
          {{ civetProjectContent.connectingEverything.objectDetection.heading }}
        </h3>

        <div class="mt-6 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
          <p
            v-for="(paragraph, index) in civetProjectContent.connectingEverything.objectDetection.description"
            :key="index"
          >
            {{ paragraph }}
          </p>
        </div>

      </div>


      <!-- 5.3 Understanding Movement and Behavior -->
      <div class="mt-16 md:mt-24">

        <h3 class="text-3xl md:text-4xl lg:text-5xl font-semibold text-white tracking-tight">
          {{ civetProjectContent.connectingEverything.movementAndBehavior.heading }}
        </h3>

        <div class="mt-6 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
          <p
            v-for="(paragraph, index) in civetProjectContent.connectingEverything.movementAndBehavior.description"
            :key="index"
          >
            {{ paragraph }}
          </p>
        </div>

        <!-- Movement, Classification & Proximity Analysis -->
        <div class="mt-12 space-y-16">

          <div
            v-for="analysis in civetProjectContent.connectingEverything.movementAndBehavior.analyses"
            :key="analysis.heading"
          >

            <h4 class="text-2xl md:text-3xl font-semibold tracking-tight text-white">
              {{ analysis.heading }}
            </h4>

            <div class="mt-4 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
              <p
                v-for="(paragraph, index) in analysis.description"
                :key="index"
              >
                {{ paragraph }}
              </p>
            </div>

            <!-- Analysis Points -->
            <div v-if="analysis.points" class="mt-8 max-w-5xl divide-y divide-[#343434] border-y border-[#343434]">
              <div
                v-for="item in analysis.points"
                :key="item.label"
                class="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-1 md:gap-6 py-4"
              >
                <h5
                  class="text-base md:text-lg font-medium text-white"
                  :class="item.description ? '' : 'md:col-span-2'"
                >
                  {{ item.label }}
                </h5>
                <p v-if="item.description" class="text-base md:text-lg leading-relaxed text-slate-400">
                  {{ item.description }}
                </p>
              </div>
            </div>

            <!-- Additional Description -->
            <div v-if="analysis.additionalDescription?.length" class="mt-8 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
              <p
                v-for="(paragraph, index) in analysis.additionalDescription"
                :key="index"
              >
                {{ paragraph }}
              </p>
            </div>

            <!-- Conclusion -->
            <div v-if="analysis.conclusion" class="mt-8 max-w-3xl space-y-4 border-l-2 border-[#d14b51] pl-6 text-lg md:text-xl leading-relaxed text-white">
              <p>
                {{ analysis.conclusion }}
              </p>
            </div>

          </div>

        </div>

      </div>


      <!-- 5.4 Combining Evidence to Determine Behavior -->
      <div class="mt-16 md:mt-24">

        <h3 class="text-3xl md:text-4xl lg:text-5xl font-semibold text-white tracking-tight">
          {{ civetProjectContent.connectingEverything.behaviorDecision.heading }}
        </h3>

        <div class="mt-6 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
          <p
            v-for="(paragraph, index) in civetProjectContent.connectingEverything.behaviorDecision.description"
            :key="index"
          >
            {{ paragraph }}
          </p>
        </div>

      </div>


      <!-- 5.5 Confirming Activity Over Time -->
      <div class="mt-16 md:mt-24">

        <h3 class="text-3xl md:text-4xl lg:text-5xl font-semibold text-white tracking-tight">
          {{ civetProjectContent.connectingEverything.activityConfirmation.heading }}
        </h3>

        <div class="mt-6 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
          <p
            v-for="(paragraph, index) in civetProjectContent.connectingEverything.activityConfirmation.description"
            :key="index"
          >
            {{ paragraph }}
          </p>
        </div>

        <div class="mt-8 max-w-5xl divide-y divide-[#343434] border-y border-[#343434]">
          <div
            v-for="item in civetProjectContent.connectingEverything.activityConfirmation.points"
            :key="item.label"
            class="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-1 md:gap-6 py-4"
          >
            <h5
              class="text-base md:text-lg font-medium text-white"
              :class="item.description ? '' : 'md:col-span-2'"
            >
              {{ item.label }}
            </h5>
            <p v-if="item.description" class="text-base md:text-lg leading-relaxed text-slate-400">
              {{ item.description }}
            </p>
          </div>
        </div>

        <div class="mt-8 max-w-3xl space-y-4 border-l-2 border-[#d14b51] pl-6 text-lg md:text-xl leading-relaxed text-white">
          <p>
            {{ civetProjectContent.connectingEverything.activityConfirmation.conclusion }}
          </p>
        </div>

      </div>


      <!-- 5.6 Tracking Eating Events -->
      <div class="mt-16 md:mt-24">

        <h3 class="text-3xl md:text-4xl lg:text-5xl font-semibold text-white tracking-tight">
          {{ civetProjectContent.connectingEverything.eatingEvents.heading }}
        </h3>

        <div class="mt-6 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
          <p
            v-for="(paragraph, index) in civetProjectContent.connectingEverything.eatingEvents.description"
            :key="index"
          >
            {{ paragraph }}
          </p>
        </div>

        <!-- Event Configuration -->
        <div class="mt-8 max-w-5xl grid grid-cols-2 md:grid-cols-4 gap-4">
          <div
            v-for="item in civetProjectContent.connectingEverything.eatingEvents.configuration"
            :key="item.label"
            class="bg-[#242424] p-4"
          >
            <p class="text-sm text-slate-400">
              {{ item.label }}
            </p>
            <p class="mt-2 text-2xl md:text-3xl font-semibold text-white">
              {{ item.value }}
            </p>
          </div>
        </div>

        <div class="mt-8 max-w-3xl space-y-4 border-l-2 border-[#d14b51] pl-6 text-lg md:text-xl leading-relaxed text-white">
          <p
            v-for="(paragraph, index) in civetProjectContent.connectingEverything.eatingEvents.conclusion"
            :key="index"
          >
            {{ paragraph }}
          </p>
        </div>

      </div>


      <!-- 5.7 Turning Observations into Records -->
      <div class="mt-16 md:mt-24">

        <h3 class="text-3xl md:text-4xl lg:text-5xl font-semibold text-white tracking-tight">
          {{ civetProjectContent.connectingEverything.outputRecords.heading }}
        </h3>

        <div class="mt-6 max-w-3xl space-y-6 text-lg md:text-xl leading-relaxed text-slate-300">
          <p
            v-for="(paragraph, index) in civetProjectContent.connectingEverything.outputRecords.description"
            :key="index"
          >
            {{ paragraph }}
          </p>
        </div>

        <div class="mt-8 max-w-5xl divide-y divide-[#343434] border-y border-[#343434]">
          <div
            v-for="item in civetProjectContent.connectingEverything.outputRecords.outputs"
            :key="item.label"
            class="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-1 md:gap-6 py-4"
          >
            <h5
              class="text-base md:text-lg font-medium text-white"
              :class="item.description ? '' : 'md:col-span-2'"
            >
              {{ item.label }}
            </h5>
            <p v-if="item.description" class="text-base md:text-lg leading-relaxed text-slate-400">
              {{ item.description }}
            </p>
          </div>
        </div>

        <div class="mt-8 max-w-3xl space-y-4 border-l-2 border-[#d14b51] pl-6 text-lg md:text-xl leading-relaxed text-white">
          <p>
            {{ civetProjectContent.connectingEverything.outputRecords.conclusion }}
          </p>
        </div>

      </div>

    </section>

  </div>
</template>