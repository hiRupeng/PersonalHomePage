<script setup lang="ts">
import { resumeSections } from '@/data/resume'
</script>

<template>
  <main class="min-h-[calc(100vh-8rem)] pt-24 pb-16">
    <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- 页面标题 -->
      <header class="mb-12">
        <h1
          class="text-3xl sm:text-4xl font-bold text-[var(--color-text)] tracking-tight"
        >
          个人简历
        </h1>
        <p class="mt-3 text-[var(--color-text-muted)] leading-relaxed">
          以下是我的职业经历、教育背景与专业技能概览。
        </p>
      </header>

      <!-- 各板块 -->
      <div class="space-y-16">
        <section
          v-for="section in resumeSections"
          :key="section.title"
        >
          <!-- 板块标题 -->
          <h2
            class="text-xl font-semibold text-[var(--color-text)] mb-8 pb-3 border-b border-[var(--color-border)]"
          >
            {{ section.title }}
          </h2>

          <!-- 时间线 -->
          <div class="relative">
            <!-- 竖线 -->
            <div
              class="absolute left-[19px] top-2 bottom-2 w-px bg-amber-200 dark:bg-amber-800"
              aria-hidden="true"
            />

            <ul class="space-y-10">
              <li
                v-for="item in section.items"
                :key="item.id"
                class="relative pl-12"
              >
                <!-- 圆点 -->
                <div
                  class="absolute left-[12px] top-1.5 w-4 h-4 rounded-full border-2 border-amber-500 bg-white dark:bg-[var(--color-bg)]"
                  aria-hidden="true"
                />

                <!-- 日期 -->
                <span
                  v-if="item.date"
                  class="inline-block text-xs font-medium tracking-wide text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/30 px-2.5 py-0.5 rounded-full mb-2"
                >
                  {{ item.date }}
                </span>

                <!-- 标题 + 副标题 -->
                <h3 class="text-base font-semibold text-[var(--color-text)] mt-1">
                  {{ item.title }}
                </h3>
                <p
                  v-if="item.subtitle"
                  class="text-sm text-[var(--color-text-muted)] mt-0.5"
                >
                  {{ item.subtitle }}
                </p>

                <!-- 描述 -->
                <p
                  v-if="item.description"
                  class="mt-2 text-sm text-[var(--color-text-muted)] leading-relaxed"
                >
                  {{ item.description }}
                </p>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  </main>
</template>
