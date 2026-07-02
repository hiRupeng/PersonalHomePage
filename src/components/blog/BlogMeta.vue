<script setup lang="ts">
defineProps<{
  date: string
  category: string
}>()

function formatDate(dateStr: string): string {
  if (!dateStr) return ''
  return dateStr.replace(/-/g, ' / ')
}
</script>

<template>
  <div class="flex items-center gap-3 text-sm">
    <time class="text-[var(--color-text-muted)]">{{ formatDate(date) }}</time>
    <span class="text-[var(--color-border)]">·</span>
    <span class="text-amber-600 dark:text-amber-400 font-medium">{{ category }}</span>
  </div>
</template>
