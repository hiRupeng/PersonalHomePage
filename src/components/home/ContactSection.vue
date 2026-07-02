<script setup lang="ts">
import { Mail, MapPin } from 'lucide-vue-next'
import { profile } from '@/data/profile'
</script>

<template>
  <section class="py-20 sm:py-24 px-4">
    <div class="max-w-3xl mx-auto text-center">
      <h2 class="text-2xl sm:text-3xl font-bold text-[var(--color-text)] mb-10">联系方式</h2>
      <div class="flex flex-col sm:flex-row items-center justify-center gap-8">
        <a
          :href="`mailto:${profile.email}`"
          class="group flex items-center gap-3 text-[var(--color-text-muted)] hover:text-amber-500 transition-colors"
        >
          <div class="w-10 h-10 flex items-center justify-center rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] group-hover:border-amber-300 group-hover:shadow-sm transition-all duration-200">
            <Mail class="w-5 h-5" />
          </div>
          <span class="text-sm sm:text-base">{{ profile.email }}</span>
        </a>
        <a
          :href="profile.github"
          target="_blank"
          rel="noopener noreferrer"
          class="group flex items-center gap-3 text-[var(--color-text-muted)] hover:text-amber-500 transition-colors"
        >
          <div class="w-10 h-10 flex items-center justify-center rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] group-hover:border-amber-300 group-hover:shadow-sm transition-all duration-200">
            <font-awesome-icon icon="fa-brands fa-github" class="w-5 h-5" />
          </div>
          <span class="text-sm sm:text-base">GitHub</span>
        </a>
        <div class="flex items-center gap-3 text-[var(--color-text-muted)]">
          <div class="w-10 h-10 flex items-center justify-center rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)]">
            <MapPin class="w-5 h-5" />
          </div>
          <span class="text-sm sm:text-base">{{ profile.location }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
