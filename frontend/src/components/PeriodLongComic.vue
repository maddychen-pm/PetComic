<script setup lang="ts">
import { computed } from 'vue'
import ComicVisual from '@/components/ComicVisual.vue'
import type { WorkListItem } from '@/types/work'
import { formatWorkTime, styleLabels } from '@/types/work'

const props = withDefaults(
  defineProps<{
    works: WorkListItem[]
    periodLabel?: string
  }>(),
  {
    periodLabel: '本周',
  },
)

const orderedWorks = computed(() =>
  [...props.works].sort(
    (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime(),
  ),
)
</script>

<template>
  <div class="overflow-hidden rounded-lg border-2 border-primary bg-[#FFF7ED]">
    <div class="border-b border-primary/20 bg-primary-light px-4 py-3 text-center">
      <p class="text-xs font-medium uppercase tracking-wide text-primary">
        Timeline Comic Strip
      </p>
      <p class="mt-0.5 font-outfit text-sm font-semibold text-text">
        {{ periodLabel }}长漫画 · 共 {{ orderedWorks.length }} 话
      </p>
    </div>

    <div class="divide-y divide-primary/15">
      <article
        v-for="(work, index) in orderedWorks"
        :key="work.id"
        class="bg-surface"
      >
        <header class="flex items-center gap-3 border-b border-border px-4 py-3">
          <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-white">
            {{ index + 1 }}
          </span>
          <div class="min-w-0">
            <h4 class="truncate font-outfit text-sm font-medium text-text">
              {{ work.title }}
            </h4>
            <p class="text-xs text-secondary">
              {{ formatWorkTime(work.created_at) }} · {{ work.pet_name }} · {{ styleLabels[work.style] }}
            </p>
          </div>
        </header>
        <div class="flex justify-center bg-[#FFFBF5] p-4">
          <ComicVisual
            :comic-id="work.id"
            :fallback-src="work.cover_url"
            variant="merged"
          />
        </div>
      </article>
    </div>
  </div>
</template>
