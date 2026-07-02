<script setup lang="ts">
import { computed, ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeft } from 'lucide-vue-next'
import { renderMarkdown } from '@/utils/markdown'
import { loadBlogPost } from '@/utils/markdown'
import BlogMeta from '@/components/blog/BlogMeta.vue'
import type { BlogMeta as BlogMetaType } from '@/types'

const route = useRoute()
const router = useRouter()
const slug = computed(() => route.params.slug as string)

const meta = ref<BlogMetaType>({ slug: '', title: '', date: '', category: '', excerpt: '' })
const htmlContent = ref('')

onMounted(async () => {
  const { meta: postMeta, content } = await loadBlogPost(slug.value)
  meta.value = postMeta
  htmlContent.value = renderMarkdown(content)
})

function goBack() {
  router.push('/blog')
}
</script>

<template>
  <section class="py-20 sm:py-24 px-4">
    <div class="max-w-2xl mx-auto">
      <button
        class="inline-flex items-center gap-2 text-sm text-[var(--color-text-muted)] hover:text-amber-500 mb-8 transition-colors cursor-pointer"
        @click="goBack"
      >
        <ArrowLeft class="w-4 h-4" />
        返回文章列表
      </button>

      <BlogMeta
        v-if="meta.date"
        :date="meta.date"
        :category="meta.category"
        class="mb-4"
      />

      <h1 class="text-3xl sm:text-4xl font-extrabold text-[var(--color-text)] mb-10 tracking-tight">
        {{ meta.title }}
      </h1>

      <article
        v-if="htmlContent"
        class="prose prose-stone dark:prose-invert max-w-none prose-headings:font-bold prose-a:text-amber-500 prose-a:no-underline hover:prose-a:underline prose-code:bg-gray-100 dark:prose-code:bg-gray-800 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-pre:bg-gray-950 prose-pre:text-gray-100 prose-blockquote:border-amber-500 prose-blockquote:text-[var(--color-text-muted)]"
        v-html="htmlContent"
      />
    </div>
  </section>
</template>
