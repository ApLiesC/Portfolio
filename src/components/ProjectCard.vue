<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  title: string
  shortTitle?: string
  description: string
  tech: string[]
  date?: string
  link?: string
  image?: string
  component?: string
}>()

const emit = defineEmits<{
// select: []
  'preview-enter': []
  'preview-leave': []
}>()

const techList = computed(() => props.tech.filter(Boolean).join(' · '))

// Phone: stacked. Wider: title | description on one row, date | tech on the next,
// so the date and tech stack always line up. Desktop adds an arrow column.
const face =
  'gutter col-start-1 row-start-1 grid grid-cols-1 content-center items-start gap-y-2 py-4 ' +
  'md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-x-6 ' +
  'flip:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_2rem] flip:gap-x-10 ' +
  'transition-[translate] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform'

const titleClass = 'type-title min-w-0 text-balance wrap-break-word'

// Date and tech stack share one style
const metaClass = 'font-body text-[15px] font-medium leading-normal xl:text-base'
</script>

<template>
  <!--  Use this when details are ready.
  <button
    type="button"
    :aria-disabled="!component"
    class="group block w-full overflow-hidden text-left outline-offset-[-3px] focus-visible:outline-2 focus-visible:outline-[#d14b51]"
    :class="component ? 'cursor-pointer' : 'cursor-default'"
    @click="component && emit('select')"
  -->
  <div
    class="group block w-full overflow-hidden text-left cursor-default"
    @mouseenter="emit('preview-enter')"
    @mouseleave="emit('preview-leave')"
  >
    <span class="grid">
      <!-- Front: title and date -->
      <span :class="face" class="text-ivory flip-active:-translate-y-full">
        <span :class="titleClass" class="flip:self-end">{{ shortTitle || title }}</span>
        <span :class="metaClass" class="md:col-start-1 md:row-start-2">{{ date }}</span>
        <!-- No hover on touch and small screens, so these show here -->
        <span class="max-w-[65ch] font-body text-base leading-normal text-pretty md:col-start-2 md:row-start-1 flip:text-copy flip:opacity-0">
          {{ description }}
        </span>
        <span :class="metaClass" class="md:col-start-2 md:row-start-2 flip:opacity-0">{{ techList }}</span>
      </span>

      <!-- Back: white, rolls up and adds the description, tech stack and arrow -->
      <span
        aria-hidden="true"
        :class="face"
        class="hidden! translate-y-full bg-ivory text-ink flip:grid! flip-active:translate-y-0 *:translate-y-5 *:transition-[translate] *:duration-500 *:ease-[cubic-bezier(0.22,1,0.36,1)] flip-active:*:translate-y-0"
      >
        <span :class="titleClass" class="self-end">{{ shortTitle || title }}</span>
        <span :class="metaClass" class="col-start-1 row-start-2 text-black/70">{{ date }}</span>
        <span class="type-body col-start-2 row-start-1 max-w-[65ch]">{{ description }}</span>
        <span :class="metaClass" class="col-start-2 row-start-2 text-black/70">{{ techList }}</span>

        <!-- Use later: arrow when there are details, "Details soon" when there aren't
        <span
          v-if="component"
          class="col-start-3 row-span-2 row-start-1 self-center"
        >
          <svg viewBox="0 0 100 100" fill="currentColor" class="w-full">
            <path d="M45 0 61 16 38 39H100V61H38L61 84 45 100 0 55V45Z" />
          </svg>
        </span>
        <span
          v-else
          :class="metaClass"
          class="col-start-3 row-span-2 row-start-1 self-center justify-self-center rotate-180 whitespace-nowrap text-black/60 [writing-mode:vertical-rl]"
        >
          Details soon
        </span>
        -->

        <span
          :class="metaClass"
          class="col-start-3 row-span-2 row-start-1 self-center justify-self-center rotate-180 whitespace-nowrap text-black/60 [writing-mode:vertical-rl]"
        >
          Details soon
        </span>

      </span>
    </span>
<!-- </button)-->  
  </div>
</template>