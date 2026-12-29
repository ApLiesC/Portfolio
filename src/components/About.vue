<script setup lang="ts">
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const START = 1 // Feb
const END = 4   // May

const isAvailable = (index: number) => index >= START && index <= END
</script>

<template>
  <section id="about" class="page-section">
    <h3 class="type-heading gutter mb-6 text-center lg:text-left">
      About
    </h3>

    <div class="gutter type-body max-w-3xl space-y-6">
      <p>
        I’m Apisit, a final-year software engineering student at Chiang Mai
        University.
      </p>

      <p class="text-ivory/60">
        I focus on understanding problems and exploring different approaches
        to solving them. With experience in both design and development, I
        enjoy working through each stage, from shaping an idea to building a
        functional product.
      </p>

      <p class="text-ivory/60">
        I’m currently looking for an internship where I can apply what I’ve
        learned, gain practical experience, and contribute alongside
        experienced developers.
      </p>

      <div class="max-w-3xl">
        <p class="type-body mb-3 min-h-[clamp(2.3rem,2.645vw,3.16rem)] font-semibold text-ivory">
          Internship availability:
          <span class="block font-normal text-ivory sm:inline">
            February – May 2027 (4 months)
          </span>
        </p>

        <ol
          aria-hidden="true"
          class="type-body grid grid-cols-6 md:grid-cols-12"
        >
          <li
            v-for="(month, index) in months"
            :key="month"
            class="border py-3 text-center sm:py-4"
            :class="
              isAvailable(index)
                ? 'border-ivory bg-ivory text-ink'
                : 'border-ivory/20 text-ivory/60'
            "
          >
            {{ month }}
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>