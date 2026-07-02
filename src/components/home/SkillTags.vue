<script setup lang="ts">
import { profile } from '@/data/profile'
</script>

<template>
  <section class="py-20 sm:py-24 px-4 bg-[var(--color-surface)] border-y border-[var(--color-border)] transition-colors duration-300">
    <div class="max-w-3xl mx-auto text-center">
      <h2 class="text-2xl sm:text-3xl font-bold text-[var(--color-text)] mb-10">技术栈</h2>
      <div class="flex flex-wrap justify-center gap-3">
        <span
          v-for="skill in profile.skills"
          :key="skill"
          class="inline-flex items-center px-4 py-2 rounded-full bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 text-sm font-medium border border-amber-200/60 dark:border-amber-800/40 hover:-translate-y-0.5 hover:shadow-sm transition-all duration-200 cursor-default"
        >
          {{ skill }}
        </span>
      </div>
    </div>
  </section>
</template>
