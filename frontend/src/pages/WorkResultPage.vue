<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ComicVisual from '@/components/ComicVisual.vue'
import { workService } from '@/services/work'
import type { WorkDetail } from '@/types/work'
import { formatWorkTime, panelLineText, styleLabels } from '@/types/work'

const route = useRoute()
const router = useRouter()

const work = ref<WorkDetail | null>(null)
const loading = ref(true)
const toast = ref('')

const workId = computed(() => route.params.id as string)

async function fetchWork() {
  loading.value = true
  try {
    const response = await workService.getWork(workId.value)
    if (response.code === 200) {
      work.value = response.data
    }
  } finally {
    loading.value = false
  }
}

function showToast(message: string) {
  toast.value = message
  window.setTimeout(() => {
    toast.value = ''
  }, 2500)
}

function handleRegenerate() {
  router.push('/create')
}

async function handleDownload() {
  try {
    const blob = await workService.downloadWork(workId.value)
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${work.value?.title ?? 'petcomic'}.png`
    link.click()
    URL.revokeObjectURL(url)
    showToast('下载成功')
  } catch {
    showToast('下载失败，请稍后重试')
  }
}

async function handleShare() {
  try {
    await navigator.clipboard.writeText(window.location.href)
    showToast('链接已复制到剪贴板')
  } catch {
    showToast('复制失败，请手动复制地址栏链接')
  }
}

function handleViewPet() {
  if (work.value?.pet_id) {
    router.push(`/pets/${work.value.pet_id}`)
  }
}

function handleViewHistory() {
  router.push('/history')
}

onMounted(fetchWork)
</script>

<template>
  <div class="mx-auto max-w-[800px] space-y-8 pb-10">
    <div
      v-if="loading"
      class="rounded border border-border bg-surface p-10 text-center text-secondary"
    >
      加载中…
    </div>

    <template v-else-if="work">
      <header>
        <h1 class="font-outfit text-[28px] font-semibold tracking-tight text-text">
          {{ work.title }}
        </h1>
        <p class="mt-2 text-sm text-secondary">
          {{ work.pet_name }} · {{ styleLabels[work.style] }} · {{ formatWorkTime(work.created_at) }}
        </p>
        <span class="mt-3 inline-block rounded bg-[#FFF7ED] px-3 py-1 text-sm text-primary">
          {{ styleLabels[work.style] }}
        </span>
      </header>

      <section class="space-y-6">
        <ComicVisual
          :comic-id="workId"
          :fallback-src="work.cover_url"
          variant="merged"
        />

        <ol class="space-y-3">
          <li
            v-for="panel in work.panels"
            :key="panel.index"
            class="flex gap-3 rounded border border-border bg-surface px-4 py-3 text-sm"
          >
            <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FFB347] text-xs font-medium text-white">
              {{ panel.index }}
            </span>
            <span class="leading-relaxed text-text">{{ panelLineText(panel) }}</span>
          </li>
        </ol>
      </section>

      <section class="flex flex-wrap items-center gap-3">
        <button
          type="button"
          class="h-10 rounded border border-border bg-surface px-5 text-sm text-text transition-colors hover:border-primary hover:text-primary"
          @click="handleRegenerate"
        >
          重新生成
        </button>
        <button
          type="button"
          class="h-10 rounded border border-border bg-surface px-5 text-sm text-text transition-colors hover:border-primary hover:text-primary"
          @click="handleDownload"
        >
          下载图片
        </button>
        <button
          type="button"
          class="h-10 rounded border border-border bg-surface px-5 text-sm text-text transition-colors hover:border-primary hover:text-primary"
          @click="handleShare"
        >
          分享
        </button>
        <button
          type="button"
          class="text-sm text-primary hover:underline"
          @click="handleViewPet"
        >
          查看宠物档案
        </button>
        <button
          type="button"
          class="text-sm text-secondary hover:underline"
          @click="handleViewHistory"
        >
          查看全部历史
        </button>
      </section>
    </template>

    <div
      v-else
      class="rounded border border-border bg-surface p-10 text-center text-secondary"
    >
      作品不存在
    </div>

    <div
      v-if="toast"
      class="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded bg-text px-4 py-2 text-sm text-white shadow-lg"
    >
      {{ toast }}
    </div>
  </div>
</template>
