<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import BlogMeta from '@/components/blog/BlogMeta.vue'
import type { BlogMeta as BlogMetaType } from '@/types'
import { loadAllBlogPosts } from '@/utils/markdown'

const router = useRouter()

interface BlogPost {
  meta: BlogMetaType
  content: string
}

const blogPosts = ref<BlogPost[]>([])
const selectedCategory = ref<string>('全部')

const categories = computed(() => {
  const cats = new Set<string>()
  cats.add('全部')
  blogPosts.value.forEach((p) => {
    if (p.meta.category) cats.add(p.meta.category)
  })
  return Array.from(cats)
})

const filteredPosts = computed(() => {
  if (selectedCategory.value === '全部') return blogPosts.value
  return blogPosts.value.filter((p) => p.meta.category === selectedCategory.value)
})

const sortedPosts = computed(() => {
  return [...filteredPosts.value].sort((a, b) => b.meta.date.localeCompare(a.meta.date))
})

function goToPost(slug: string) {
  router.push(`/blog/${slug}`)
}

onMounted(async () => {
  blogPosts.value = await loadAllBlogPosts()
})
</script>

<template>
  <section class="py-20 sm:py-24 px-4">
    <div class="max-w-4xl mx-auto">
      <div class="text-center mb-12">
        <h1 class="text-3xl sm:text-4xl font-extrabold text-[var(--color-text)] mb-4">文章 &amp; 日记</h1>
        <p class="text-[var(--color-text-muted)] max-w-lg mx-auto">记录技术心得、生活感悟与成长点滴。</p>
      </div>

      <!-- Category Filter -->
      <div class="mb-10 overflow-x-auto -mx-4 px-4 md:overflow-visible md:px-0 scrollbar-hide">
        <div class="flex md:justify-center gap-2 min-w-max">
          <button
            v-for="cat in categories"
            :key="cat"
            class="px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 cursor-pointer whitespace-nowrap"
            :class="
              selectedCategory === cat
                ? 'bg-amber-500 border-amber-500 text-white'
                : 'border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-amber-300 hover:text-amber-600 dark:hover:text-amber-400'
            "
            @click="selectedCategory = cat"
          >
            {{ cat }}
          </button>
        </div>
      </div>

      <!-- Post List -->
      <div v-if="sortedPosts.length > 0" class="space-y-4">
        <div
          v-for="post in sortedPosts"
          :key="post.meta.slug"
          class="card p-5 sm:p-6 cursor-pointer"
          @click="goToPost(post.meta.slug)"
        >
          <BlogMeta :date="post.meta.date" :category="post.meta.category" />
          <h2 class="text-lg sm:text-xl font-bold text-[var(--color-text)] mt-2 mb-2 hover:text-amber-500 transition-colors">
            {{ post.meta.title }}
          </h2>
          <p class="text-sm text-[var(--color-text-muted)] leading-relaxed line-clamp-2">
            {{ post.meta.excerpt }}
          </p>
        </div>
      </div>

      <div v-else class="text-center py-20">
        <p class="text-[var(--color-text-muted)]">暂无文章，敬请期待。</p>
      </div>
    </div>
  </section>
</template>
