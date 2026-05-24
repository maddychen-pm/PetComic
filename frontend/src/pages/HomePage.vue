<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import ComicVisual from '@/components/ComicVisual.vue'
import ExampleCarousel from '@/components/ExampleCarousel.vue'
import { exampleService } from '@/services/example'
import type { ExampleComic } from '@/types/example'

const router = useRouter()
const examples = ref<ExampleComic[]>([])
const loading = ref(true)

const steps = [
  {
    number: '①',
    title: '上传宠物照片',
    description: '支持 JPG/PNG，最多 3 张，让 AI 记住你的毛孩子',
  },
  {
    number: '②',
    title: '描述今日日常',
    description: '写下今天发生的搞笑小事，比如偷吃、拆家、撒娇',
  },
  {
    number: '③',
    title: '一键生成四格漫画',
    description: '自动完成剧情、分镜、台词，秒变漫画日记',
  },
]

function goCreate() {
  router.push('/create')
}

onMounted(async () => {
  try {
    const response = await exampleService.getExamples()
    examples.value = response.data.items
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="space-y-12 pb-8">
    <section class="grid items-center gap-10 lg:grid-cols-[55%_45%]">
      <div>
        <h1 class="font-outfit text-4xl font-semibold tracking-tight text-text">
          把宠物日常，变成四格漫画
        </h1>
        <p class="mt-4 max-w-xl text-base leading-relaxed text-secondary">
          上传一张照片，写一段日常，AI 帮你生成有剧情、有台词的搞笑四格漫画
        </p>
        <button
          type="button"
          class="mt-6 h-12 w-40 rounded bg-primary text-base font-medium text-white transition-opacity hover:opacity-90"
          @click="goCreate"
        >
          开始创作
        </button>
      </div>

      <div class="flex justify-center lg:justify-end">
        <ComicVisual
          comic-id="ex-004"
          variant="grid"
          size="lg"
        />
      </div>
    </section>

    <section class="grid gap-6 md:grid-cols-3">
      <article
        v-for="step in steps"
        :key="step.number"
        class="rounded border border-border bg-surface p-6 shadow-sm"
      >
        <div class="mb-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#FFB347] text-sm font-medium text-white">
          {{ step.number }}
        </div>
        <h2 class="font-outfit text-lg font-medium text-text">
          {{ step.title }}
        </h2>
        <p class="mt-2 text-sm leading-relaxed text-secondary">
          {{ step.description }}
        </p>
      </article>
    </section>

    <ExampleCarousel
      v-if="!loading && examples.length > 0"
      :items="examples"
    />

    <div class="flex justify-center pt-2">
      <button
        type="button"
        class="h-12 w-40 rounded bg-primary text-base font-medium text-white transition-opacity hover:opacity-90"
        @click="goCreate"
      >
        立即体验
      </button>
    </div>
  </div>
</template>
