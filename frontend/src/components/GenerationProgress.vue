<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  activeIndex: number
}>()

const steps = [
  '正在理解宠物照片…',
  '正在提取角色特征…',
  '正在编写搞笑剧情…',
  '正在规划四格分镜…',
  '正在生成漫画台词…',
  '正在绘制四格漫画…',
]

const visibleSteps = computed(() =>
  steps.map((label, index) => ({
    label,
    done: index < props.activeIndex,
    active: index === props.activeIndex,
  })),
)
</script>

<template>
  <div class="rounded border border-border bg-surface p-5">
    <h3 class="font-outfit text-lg font-medium text-text">
      生成进度
    </h3>
    <ul class="mt-4 space-y-3">
      <li
        v-for="(step, index) in visibleSteps"
        :key="index"
        class="flex items-center gap-3 text-sm"
        :class="step.done || step.active ? 'text-text' : 'text-secondary'"
      >
        <span
          class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs"
          :class="step.done ? 'bg-[#22C55E] text-white' : 'border border-border bg-background'"
        >
          {{ step.done ? '✓' : '○' }}
        </span>
        {{ step.label }}
      </li>
    </ul>
  </div>
</template>
