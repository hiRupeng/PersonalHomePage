<script setup lang="ts">
import { useRouter } from 'vue-router'
import { Home } from 'lucide-vue-next'

const router = useRouter()
</script>

<template>
  <section class="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-20">
    <div class="text-center">
      <p class="text-8xl sm:text-9xl font-extrabold text-amber-500 mb-6">404</p>
      <h1 class="text-2xl sm:text-3xl font-bold text-[var(--color-text)] mb-4">页面未找到</h1>
      <p class="text-[var(--color-text-muted)] mb-10 max-w-md mx-auto">
        你访问的页面不存在或已被移走。别担心，你可以回到首页继续浏览。
      </p>
      <button
        class="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
        @click="router.push('/')"
      >
        <Home class="w-4 h-4" />
        返回首页
      </button>
    </div>
  </section>
</template>
