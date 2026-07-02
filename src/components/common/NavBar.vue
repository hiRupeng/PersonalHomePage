<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Menu, X } from 'lucide-vue-next'
import ThemeToggle from './ThemeToggle.vue'

const router = useRouter()
const route = useRoute()
const menuOpen = ref(false)

const navItems = [
  { label: '首页', path: '/' },
  { label: '简历', path: '/resume' },
  { label: '作品', path: '/projects' },
  { label: '文章', path: '/blog' },
]

function navigate(path: string) {
  menuOpen.value = false
  router.push(path)
}

function isActive(path: string): boolean {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}
</script>

<template>
  <nav
    class="fixed top-0 left-0 right-0 z-50 bg-[var(--color-bg)]/80 backdrop-blur-md border-b border-[var(--color-border)] transition-colors duration-300"
  >
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <button
          class="text-lg font-bold text-[var(--color-text)] tracking-tight hover:text-amber-500 transition-colors cursor-pointer"
          @click="navigate('/')"
        >
          LRP
        </button>

        <!-- Desktop Nav -->
        <div class="hidden md:flex items-center gap-1">
          <button
            v-for="item in navItems"
            :key="item.path"
            class="relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 cursor-pointer"
            :class="
              isActive(item.path)
                ? 'text-amber-600 dark:text-amber-400'
                : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
            "
            @click="navigate(item.path)"
          >
            {{ item.label }}
            <span
              v-if="isActive(item.path)"
              class="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-amber-500 rounded-full"
            />
          </button>
          <div class="ml-3 pl-3 border-l border-[var(--color-border)]">
            <ThemeToggle />
          </div>
        </div>

        <!-- Mobile Menu Button -->
        <div class="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            class="p-2 rounded-lg text-[var(--color-text)] hover:bg-[var(--color-border)] transition-colors cursor-pointer"
            aria-label="切换菜单"
            @click="menuOpen = !menuOpen"
          >
            <Menu v-if="!menuOpen" class="w-5 h-5" />
            <X v-else class="w-5 h-5" />
          </button>
        </div>
      </div>

      <!-- Mobile Nav -->
      <transition name="slide-down">
        <div
          v-if="menuOpen"
          class="md:hidden border-t border-[var(--color-border)] py-3 space-y-1"
        >
          <button
            v-for="item in navItems"
            :key="item.path"
            class="block w-full text-left px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 cursor-pointer"
            :class="
              isActive(item.path)
                ? 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400'
                : 'text-[var(--color-text-muted)] hover:bg-[var(--color-border)] hover:text-[var(--color-text)]'
            "
            @click="navigate(item.path)"
          >
            {{ item.label }}
          </button>
        </div>
      </transition>
    </div>
  </nav>
</template>
