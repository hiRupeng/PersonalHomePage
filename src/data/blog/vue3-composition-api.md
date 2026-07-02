---
title: "Vue 3 Composition API 实践总结"
date: "2024-03-20"
category: "前端开发"
excerpt: "分享在实际项目中使用 Vue 3 Composition API 的一些心得和最佳实践。"
---

# Vue 3 Composition API 实践总结

在最近的项目中全面使用了 Vue 3 的 Composition API，这里总结一些实践经验。

## 为什么选择 Composition API

相比 Options API，Composition API 最大的优势在于**逻辑复用**和**代码组织**。当组件变得复杂时，Options API 会把同一功能的代码分散在 `data`、`methods`、`computed` 等不同选项中，而 Composition API 可以将它们组织在一起。

## setup 语法糖

`<script setup>` 是目前最推荐的方式：

```vue
<script setup lang="ts">
import { ref, computed } from 'vue'

const count = ref(0)
const doubled = computed(() => count.value * 2)

function increment() {
  count.value++
}
</script>
```

## Composable 模式

这是我个人觉得最有价值的部分——将可复用逻辑抽成 composable：

```typescript
// useCounter.ts
export function useCounter(initialValue = 0) {
  const count = ref(initialValue)
  const doubled = computed(() => count.value * 2)

  function increment() {
    count.value++
  }

  return { count, doubled, increment }
}
```

## 小结

Composition API 的学习曲线确实比 Options API 稍陡，但一旦适应，你会爱上这种灵活的组织方式。对于新项目，推荐直接使用 Composition API。
