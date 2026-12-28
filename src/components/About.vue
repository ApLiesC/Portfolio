
<script setup lang="ts">
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const START = 1
const END = 4

const isAvailable = (index: number) => index >= START && index <= END
</script>

<template>
  <section id="about" aria-labelledby="about-title" class="page-section gutter">
    <h2 id="about-title" class="type-heading">About</h2>

    <div class="mt-6 flex max-w-280 flex-col gap-6">
      <p class="type-body max-w-[75ch] text-ivory">
        I’m Apisit, a final-year software engineering student at Chiang Mai University.
      </p>

      <p class="type-body max-w-[75ch] text-ivory/60">
        I focus on understanding problems and exploring different approaches to solving them.
        With experience in both design and development, I enjoy working through each stage,
        from shaping an idea to building a functional product.
      </p>

      <p class="type-body max-w-[75ch] text-ivory/60">
        I’m currently looking for an internship where I can apply what I’ve learned,
        gain practical experience, and contribute alongside experienced developers.
      </p>

      <div class="max-w-180">
        <p class="type-body mb-3 text-ivory">
          Internship availability :
          <span class="text-ivory">February – May 2027 (4 months)</span>
        </p>

        <ol aria-hidden="true" class="grid grid-cols-6 md:grid-cols-12">
          <li
            v-for="(month, index) in months"
            :key="month"
            class="border px-1 py-3 text-center font-body text-sm leading-normal sm:py-4 sm:text-base"
            :class="
              isAvailable(index)
                ? 'border-[#268a71] bg-[#268a71] font-semibold text-ink'
                : 'border-ivory/20 font-normal text-ivory/55'
            "
          >
            {{ month }}
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
