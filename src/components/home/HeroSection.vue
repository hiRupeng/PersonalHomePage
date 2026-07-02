<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight, FileText } from 'lucide-vue-next'
import { profile } from '@/data/profile'

const router = useRouter()
const typedText = ref('')
const showCursor = ref(true)

const fullText = profile.tagline

function startTyping() {
  let i = 0
  const interval = setInterval(() => {
    if (i < fullText.length) {
      typedText.value += fullText[i]
      i++
    } else {
      clearInterval(interval)
      showCursor.value = false
      setTimeout(() => {
        showCursor.value = true
      }, 2000)
    }
  }, 80)
}

onMounted(() => {
  setTimeout(startTyping, 300)
})
</script>

<template>
  <section class="relative min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
    <div class="max-w-3xl mx-auto text-center py-24 sm:py-32">
      <!-- Avatar -->
      <div class="mb-8 animate-fade-in-up">
        <div class="relative inline-block">
          <div class="absolute inset-0 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 blur-xl opacity-30" />
          <img
            :src="profile.avatar"
            :alt="profile.name"
            class="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full object-cover border-4 border-[var(--color-surface)] shadow-lg"
          />
        </div>
      </div>

      <!-- Name -->
      <h1
        class="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[var(--color-text)] tracking-tight mb-4 animate-fade-in-up"
        style="animation-delay: 0.1s"
      >
        {{ profile.name }}
      </h1>

      <!-- Typed tagline -->
      <div
        class="text-lg sm:text-xl text-[var(--color-text-muted)] h-8 mb-6 animate-fade-in-up"
        style="animation-delay: 0.2s"
      >
        <span>{{ typedText }}</span>
        <span
          v-if="showCursor"
          class="inline-block w-0.5 h-5 bg-amber-500 ml-0.5 align-middle animate-blink-caret"
        />
      </div>

      <!-- Bio -->
      <p
        class="max-w-prose mx-auto text-base sm:text-lg text-[var(--color-text-muted)] leading-relaxed mb-10 animate-fade-in-up"
        style="animation-delay: 0.4s"
      >
        {{ profile.bio }}
      </p>

      <!-- CTA Buttons -->
      <div
        class="flex flex-col sm:flex-row items-center justify-center gap-3 animate-fade-in-up"
        style="animation-delay: 0.5s"
      >
        <button
          class="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
          @click="router.push('/projects')"
        >
          <ArrowRight class="w-4 h-4" />
          查看作品
        </button>
        <button
          class="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-amber-500/40 text-amber-600 dark:text-amber-400 font-semibold hover:bg-amber-50 dark:hover:bg-amber-500/10 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
          @click="router.push('/blog')"
        >
          <FileText class="w-4 h-4" />
          阅读文章
        </button>
      </div>
    </div>
  </section>
</template>
