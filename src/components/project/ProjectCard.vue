<script setup lang="ts">
import { ExternalLink, Download, Github } from 'lucide-vue-next'
import type { Project } from '@/types'

defineProps<{
  project: Project
}>()
</script>

<template>
  <div class="card p-6 group">
    <!-- Image -->
    <div class="relative overflow-hidden rounded-lg mb-5 aspect-video bg-gray-100 dark:bg-gray-800">
      <img
        :src="project.image"
        :alt="project.name"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
    </div>

    <!-- Title & Description -->
    <h3 class="text-xl font-bold text-[var(--color-text)] mb-2">{{ project.name }}</h3>
    <p class="text-sm text-[var(--color-text-muted)] leading-relaxed mb-4 line-clamp-3">
      {{ project.description }}
    </p>

    <!-- Tags -->
    <div class="flex flex-wrap gap-1.5 mb-5">
      <span
        v-for="tag in project.tags"
        :key="tag"
        class="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400"
      >
        {{ tag }}
      </span>
    </div>

    <!-- Actions -->
    <div class="flex items-center gap-3 pt-3 border-t border-[var(--color-border)]">
      <a
        v-if="project.demoUrl"
        :href="project.demoUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-1.5 text-sm font-medium text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 transition-colors"
      >
        <ExternalLink class="w-3.5 h-3.5" />
        查看演示
      </a>
      <a
        v-if="project.sourceUrl"
        :href="project.sourceUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
      >
        <Github class="w-3.5 h-3.5" />
        源代码
      </a>
      <a
        v-if="project.downloadUrl"
        :href="project.downloadUrl"
        class="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors ml-auto"
      >
        <Download class="w-3.5 h-3.5" />
        下载
      </a>
    </div>
  </div>
</template>
