<script setup lang="ts">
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
  select: []
  'preview-enter': []
  'preview-leave': []
}>()

// Phone: stacked. Wider: title | description on one row, date | tech on the next,
// so the date and tech stack always line up. Desktop adds an arrow column.
const face =
  'col-start-1 row-start-1 grid grid-cols-1 content-center items-start gap-y-2 px-4 py-4 ' +
  'md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-x-6 md:px-6 ' +
  'flip:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_2rem] flip:gap-x-10 flip:py-4 ' +
  'transition-[translate] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform'

const titleClass =
  'block min-w-0 font-display text-[clamp(1.75rem,2.8vw,3.5rem)] leading-[1.15] tracking-[0.015em] [word-spacing:0.08em] text-balance uppercase wrap-break-word'

// Date and tech stack share one style
const metaClass = 'block font-body text-[15px] font-medium leading-normal xl:text-base'
</script>

<template>
  <button
    type="button"
    :aria-disabled="!props.component"
    :class="[
      'group block w-full overflow-hidden text-left outline-offset-[-3px] focus-visible:outline-2 focus-visible:outline-[#d14b51]',
      props.component ? 'cursor-pointer' : 'cursor-default',
    ]"
    @click="props.component && emit('select')"
    @mouseenter="emit('preview-enter')"
    @mouseleave="emit('preview-leave')"
  >
    <span class="grid">
      <!-- Front: title and date -->
      <span
        :class="[face, 'text-[#eeefea] flip:group-hover:-translate-y-full flip:group-focus-visible:-translate-y-full']"
      >
        <span :class="[titleClass, 'flip:self-end']">{{ shortTitle || title }}</span>
        <span :class="[metaClass, 'md:col-start-1 md:row-start-2']">{{ date }}</span>
        <!-- No hover on touch and small screens, so these show here -->
        <span class="block max-w-[65ch] font-body text-base leading-normal text-pretty md:col-start-2 md:row-start-1 flip:text-[clamp(1rem,1.15vw,1.25rem)] flip:opacity-0">
          {{ description }}
        </span>
        <span :class="[metaClass, 'md:col-start-2 md:row-start-2 flip:opacity-0']">
          {{ tech.filter(Boolean).join(' · ') }}
        </span>
      </span>

      <!-- Back: white, rolls up and adds the description, tech stack and arrow -->
      <span
        aria-hidden="true"
        :class="[face, 'hidden! translate-y-full bg-[#eeefea] text-[#0a0a0a] flip:grid! flip:group-hover:translate-y-0 flip:group-focus-visible:translate-y-0', '*:transition-[translate] *:duration-900 *:ease-[cubic-bezier(0.22,1,0.36,1)] *:translate-y-5 flip:group-hover:*:translate-y-0 flip:group-focus-visible:*:translate-y-0']"
      >
        <span :class="[titleClass, 'self-end']">{{ shortTitle || title }}</span>
        <span :class="[metaClass, 'col-start-1 row-start-2 text-black/70']">{{ date }}</span>
        <span class="col-start-2 row-start-1 block max-w-[65ch] font-body text-[clamp(1rem,1.15vw,1.25rem)] leading-normal text-pretty">
          {{ description }}
        </span>
        <span :class="[metaClass, 'col-start-2 row-start-2 text-black/70']">
          {{ tech.filter(Boolean).join(' · ') }}
        </span>
        <span class="col-start-3 row-span-2 row-start-1 block self-center">
          <svg v-if="component" viewBox="0 0 100 100" fill="currentColor" class="w-full">
            <path d="M45 0 61 16 38 39H100V61H38L61 84 45 100 0 55V45Z" />
          </svg>
        </span>
      </span>
    </span>
  </button>
</template>