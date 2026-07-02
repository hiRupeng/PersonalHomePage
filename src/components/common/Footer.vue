<script setup lang="ts">
import { Github } from 'lucide-vue-next'
import { profile } from '@/data/profile'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-[var(--color-border)] bg-[var(--color-bg)] transition-colors duration-300">
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
        <p class="text-sm text-[var(--color-text-muted)]">
          &copy; {{ currentYear }} {{ profile.name }}. All rights reserved.
        </p>
        <div class="flex items-center gap-4">
          <a
            :href="profile.github"
            target="_blank"
            rel="noopener noreferrer"
            class="text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
            aria-label="GitHub"
          >
            <Github class="w-5 h-5" />
          </a>
          <a
            :href="`mailto:${profile.email}`"
            class="text-sm text-[var(--color-text-muted)] hover:text-amber-500 transition-colors"
          >
            {{ profile.email }}
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>
