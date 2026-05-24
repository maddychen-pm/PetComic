<script setup lang="ts">
import { computed } from 'vue'
import PeriodLongComic from '@/components/PeriodLongComic.vue'
import WorkThumbnail from '@/components/WorkThumbnail.vue'
import type {
  PeriodSummary,
  SummaryPeriod,
  TimelineNodeData,
} from '@/types/periodSummary'
import { PERIOD_CONFIG, getSectionTitles } from '@/types/periodSummary'
import type { WorkListItem } from '@/types/work'
import { formatWorkTime, styleLabels } from '@/types/work'

const props = defineProps<{
  node: TimelineNodeData
  period: SummaryPeriod
  works: WorkListItem[]
  summary: PeriodSummary | null
  generating: boolean
}>()

const emit = defineEmits<{
  generate: []
  regenerate: []
  save: []
  download: []
  viewWork: [id: string]
  create: []
}>()

const config = computed(() => PERIOD_CONFIG[props.period])

const summaryComicWorks = computed(() => {
  if (!props.summary) return []
  const idSet = new Set(props.summary.work_ids)
  return props.works.filter((work) => idSet.has(work.id))
})

const summarySections = computed(() => {
  if (!props.summary) return []
  const c = props.summary.content
  const titles = getSectionTitles(props.period)
  return [
    { key: 'keywords', title: titles.keywords, content: c.keywords.join(' · '), type: 'tags' as const },
    { key: 'mood', title: titles.mood, content: c.pet_mood, type: 'text' as const },
    { key: 'highlights', title: titles.highlights, content: c.highlights, type: 'text' as const },
    { key: 'review', title: titles.review, content: c.daily_review, type: 'list' as const },
    { key: 'perspective', title: titles.perspective, content: c.pet_perspective, type: 'text' as const },
    { key: 'relationship', title: titles.relationship, content: c.relationship_change, type: 'text' as const },
    { key: 'share', title: titles.share, content: c.share_text, type: 'quote' as const },
  ]
})
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h3 class="font-outfit text-base font-semibold text-text">
        {{ node.range.label }} · 漫画记录
      </h3>
      <span class="text-sm text-secondary">共 {{ node.works_count }} 条</span>
    </div>

    <div
      v-if="works.length === 0"
      class="rounded border border-dashed border-border bg-surface p-8 text-center"
    >
      <p class="text-secondary">
        该时段还没有记录
      </p>
      <button
        v-if="node.range.isCurrent"
        type="button"
        class="mt-4 rounded bg-primary px-5 py-2 text-sm font-medium text-white hover:opacity-90"
        @click="emit('create')"
      >
        开始创作
      </button>
    </div>

    <ol
      v-else
      class="relative space-y-3 before:absolute before:bottom-2 before:left-[11px] before:top-2 before:w-px before:bg-border"
    >
      <li
        v-for="work in works"
        :key="work.id"
        class="relative flex gap-3 pl-8"
      >
        <span class="absolute left-0 top-3 h-6 w-6 rounded-full border-2 border-primary bg-surface" />
        <button
          type="button"
          class="flex flex-1 gap-3 overflow-hidden rounded border border-border bg-surface p-3 text-left shadow-sm transition-colors hover:border-primary/50"
          @click="emit('viewWork', work.id)"
        >
          <div class="h-16 w-20 shrink-0 overflow-hidden rounded">
            <WorkThumbnail :comic-id="work.id" />
          </div>
          <div class="min-w-0">
            <time class="text-xs text-secondary">{{ formatWorkTime(work.created_at) }}</time>
            <p class="mt-0.5 font-outfit text-sm font-medium text-text">{{ work.title }}</p>
            <p class="mt-0.5 text-xs text-secondary">
              {{ work.pet_name }} · {{ styleLabels[work.style] }}
            </p>
          </div>
        </button>
      </li>
    </ol>

    <div
      v-if="!summary"
      class="rounded border border-border bg-surface p-5"
    >
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p class="font-outfit text-sm font-semibold text-text">
            生成{{ config.label }}总结
          </p>
          <p
            v-if="!node.can_generate"
            class="mt-1 text-sm text-primary"
          >
            记录少于 {{ config.minWorks }} 条，继续记录更多宠物日常后再生成吧
          </p>
          <p
            v-else
            class="mt-1 text-sm text-secondary"
          >
            AI 将合成长漫画并生成{{ config.label }}总结
          </p>
        </div>
        <button
          type="button"
          class="h-10 shrink-0 rounded px-6 text-sm font-medium transition-opacity"
          :class="node.can_generate && !generating
            ? 'bg-primary text-white hover:opacity-90'
            : 'cursor-not-allowed bg-border text-secondary'"
          :disabled="!node.can_generate || generating"
          @click="emit('generate')"
        >
          {{ generating ? '生成中…' : config.generateLabel }}
        </button>
      </div>
    </div>

    <div
      v-else
      class="overflow-hidden rounded border-2 border-primary bg-surface shadow-sm"
    >
      <div class="bg-primary-light px-5 py-4">
        <p class="text-xs font-medium uppercase tracking-wide text-primary">
          {{ config.label }} Report
        </p>
        <h3 class="mt-1 font-outfit text-xl font-semibold text-text">
          {{ summary.content.title }}
        </h3>
        <p class="mt-1 text-sm text-secondary">
          {{ summary.period_label }} · {{ summary.works_count }} 条记录
          <span
            v-if="summary.saved"
            class="ml-2 rounded bg-primary/10 px-2 py-0.5 text-xs text-primary"
          >
            已保存
          </span>
        </p>
      </div>

      <div
        v-if="summaryComicWorks.length > 0"
        class="border-b border-border p-5"
      >
        <PeriodLongComic
          :works="summaryComicWorks"
          :period-label="config.unit"
        />
      </div>

      <div class="space-y-5 p-5">
        <div
          v-for="section in summarySections"
          :key="section.key"
        >
          <h4 class="font-outfit text-sm font-semibold text-text">
            {{ section.title }}
          </h4>
          <p
            v-if="section.type === 'text'"
            class="mt-2 text-sm leading-relaxed text-secondary"
          >
            {{ section.content }}
          </p>
          <p
            v-else-if="section.type === 'tags'"
            class="mt-2 text-sm font-medium text-primary"
          >
            {{ section.content }}
          </p>
          <blockquote
            v-else-if="section.type === 'quote'"
            class="mt-2 rounded border-l-4 border-primary bg-[#FFF7ED] px-4 py-3 text-sm leading-relaxed text-text"
          >
            {{ section.content }}
          </blockquote>
          <pre
            v-else-if="section.type === 'list'"
            class="mt-2 whitespace-pre-wrap font-sans text-sm leading-relaxed text-secondary"
          >{{ section.content }}</pre>
        </div>
      </div>

      <div class="flex flex-wrap gap-3 border-t border-border px-5 py-4">
        <button
          type="button"
          class="h-10 rounded border border-border bg-surface px-5 text-sm text-text transition-colors hover:border-primary hover:text-primary"
          :disabled="generating"
          @click="emit('regenerate')"
        >
          重新生成
        </button>
        <button
          type="button"
          class="h-10 rounded border border-border bg-surface px-5 text-sm text-text transition-colors hover:border-primary hover:text-primary"
          @click="emit('save')"
        >
          保存总结
        </button>
        <button
          type="button"
          class="h-10 rounded border border-border bg-surface px-5 text-sm text-text transition-colors hover:border-primary hover:text-primary"
          @click="emit('download')"
        >
          下载总结卡片
        </button>
      </div>
    </div>
  </div>
</template>
