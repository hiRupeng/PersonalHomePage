<script setup lang="ts">
import ProjectCard from '@/components/project/ProjectCard.vue'
import { projects } from '@/data/projects'
</script>

<template>
  <section class="py-20 sm:py-24 px-4">
    <div class="max-w-5xl mx-auto">
      <div class="text-center mb-16">
        <h1 class="text-3xl sm:text-4xl font-extrabold text-[var(--color-text)] mb-4">作品展示</h1>
        <p class="text-[var(--color-text-muted)] max-w-lg mx-auto">这里是我参与和独立完成的一些项目，每个项目都是一次成长的见证。</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ProjectCard
          v-for="project in projects"
          :key="project.id"
          :project="project"
        />
      </div>
    </div>
  </section>
</template>
