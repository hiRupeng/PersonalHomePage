<script setup lang="ts">
import { Sun, Moon } from 'lucide-vue-next'
import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()
</script>

<template>
  <button
    class="relative w-9 h-9 flex items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-amber-500/40 transition-all duration-200 cursor-pointer"
    :aria-label="themeStore.theme === 'light' ? '切换到深色模式' : '切换到浅色模式'"
    @click="themeStore.toggleTheme()"
  >
    <transition name="theme-icon" mode="out-in">
      <Sun
        v-if="themeStore.theme === 'dark'"
        key="sun"
        class="w-4 h-4 text-amber-500"
      />
      <Moon
        v-else
        key="moon"
        class="w-4 h-4 text-gray-500"
      />
    </transition>
  </button>
</template>

<style scoped>
.theme-icon-enter-active,
.theme-icon-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.theme-icon-enter-from {
  opacity: 0;
  transform: rotate(-90deg) scale(0.5);
}
.theme-icon-leave-to {
  opacity: 0;
  transform: rotate(90deg) scale(0.5);
}
</style>
