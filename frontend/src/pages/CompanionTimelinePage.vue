<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import TimelineSummaryPanel from '@/components/TimelineSummaryPanel.vue'
import { petService } from '@/services/pet'
import { periodSummaryService } from '@/services/periodSummary'
import type { Pet } from '@/types/pet'
import type {
  PeriodSummary,
  SummaryPeriod,
  TimelineNodeData,
} from '@/types/periodSummary'
import { PERIOD_CONFIG } from '@/types/periodSummary'
import type { WorkListItem } from '@/types/work'

const PERIOD_TABS: { value: SummaryPeriod; label: string }[] = [
  { value: 'week', label: '周度' },
  { value: 'month', label: '月度' },
  { value: 'year', label: '年度' },
]

const router = useRouter()

const pets = ref<Pet[]>([])
const selectedPetId = ref('')
const periodType = ref<SummaryPeriod>('week')
const timelineNodes = ref<TimelineNodeData[]>([])
const activePeriodKey = ref('')
const periodWorks = ref<WorkListItem[]>([])
const activeSummary = ref<PeriodSummary | null>(null)
const loading = ref(true)
const worksLoading = ref(false)
const generating = ref(false)
const toast = ref('')

const scopeLabel = computed(() => {
  if (!selectedPetId.value) return '全部宠物'
  return pets.value.find((p) => p.id === selectedPetId.value)?.name ?? '当前宠物'
})

const activeNode = computed(() =>
  timelineNodes.value.find((node) => node.range.key === activePeriodKey.value) ?? null,
)

function showToast(message: string) {
  toast.value = message
  window.setTimeout(() => {
    toast.value = ''
  }, 2500)
}

function nodeStatus(node: TimelineNodeData): { label: string; className: string } {
  if (node.summary) {
    return { label: '已生成', className: 'bg-primary text-white' }
  }
  if (node.works_count === 0) {
    return { label: '暂无记录', className: 'bg-border text-secondary' }
  }
  if (!node.can_generate) {
    return { label: '记录不足', className: 'bg-[#FFF7ED] text-primary' }
  }
  return { label: '可生成', className: 'border-2 border-primary bg-surface text-primary' }
}

async function fetchPets() {
  const response = await petService.getPets()
  pets.value = response.data.items
}

async function fetchTimeline() {
  loading.value = true
  try {
    const response = await periodSummaryService.getTimeline(
      selectedPetId.value || undefined,
      periodType.value,
    )
    timelineNodes.value = response.data.nodes

    const current = response.data.nodes.find((node) => node.range.isCurrent)
    const fallback = response.data.nodes[0]
    activePeriodKey.value = current?.range.key ?? fallback?.range.key ?? ''

    await loadActivePeriod()
  } finally {
    loading.value = false
  }
}

async function loadActivePeriod() {
  if (!activePeriodKey.value) {
    periodWorks.value = []
    activeSummary.value = null
    return
  }

  worksLoading.value = true
  try {
    const petId = selectedPetId.value || undefined
    const worksRes = await periodSummaryService.getPeriodWorks(
      periodType.value,
      activePeriodKey.value,
      petId,
    )
    periodWorks.value = worksRes.data.items

    const node = timelineNodes.value.find((item) => item.range.key === activePeriodKey.value)
    activeSummary.value = node?.summary ?? null
  } finally {
    worksLoading.value = false
  }
}

function selectNode(node: TimelineNodeData) {
  activePeriodKey.value = node.range.key
  activeSummary.value = node.summary
  loadActivePeriod()
}

function updateNodeSummary(summary: PeriodSummary) {
  timelineNodes.value = timelineNodes.value.map((node) =>
    node.range.key === summary.period_key
      ? { ...node, summary }
      : node,
  )
  activeSummary.value = summary
}

async function handleGenerate() {
  if (!activeNode.value || generating.value) return

  generating.value = true
  try {
    const response = await periodSummaryService.generate({
      period: periodType.value,
      period_key: activePeriodKey.value,
      pet_id: selectedPetId.value || undefined,
    })
    if (response.code === 200) {
      updateNodeSummary(response.data)
      showToast(`${PERIOD_CONFIG[periodType.value].label}总结生成成功`)
    } else {
      showToast(response.message)
    }
  } finally {
    generating.value = false
  }
}

async function handleRegenerate() {
  if (!activeNode.value || generating.value) return

  generating.value = true
  try {
    const response = await periodSummaryService.generate({
      period: periodType.value,
      period_key: activePeriodKey.value,
      pet_id: selectedPetId.value || undefined,
    })
    if (response.code === 200) {
      updateNodeSummary(response.data)
      showToast('总结已重新生成')
    } else {
      showToast(response.message)
    }
  } finally {
    generating.value = false
  }
}

async function handleSave() {
  if (!activeSummary.value) return
  const response = await periodSummaryService.save(activeSummary.value)
  if (response.code === 200) {
    updateNodeSummary(response.data)
    showToast('总结已保存')
  }
}

function handleDownloadCard() {
  showToast('下载功能即将上线，敬请期待')
}

function goViewWork(id: string) {
  router.push(`/works/${id}`)
}

function goCreate() {
  router.push('/create')
}

watch(selectedPetId, fetchTimeline)
watch(periodType, fetchTimeline)

onMounted(async () => {
  await fetchPets()
  await fetchTimeline()
})
</script>

<template>
  <div class="pb-10">
    <header class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 class="font-outfit text-[28px] font-semibold tracking-tight text-text">
          陪伴时光轴
        </h1>
        <p class="mt-2 text-sm text-secondary">
          {{ scopeLabel }} · 用时间轴记录与宠物在一起的周、月、年
        </p>
      </div>
      <select
        v-model="selectedPetId"
        class="h-10 rounded border border-border bg-surface px-4 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
      >
        <option value="">
          全部宠物
        </option>
        <option
          v-for="pet in pets"
          :key="pet.id"
          :value="pet.id"
        >
          {{ pet.name }}
        </option>
      </select>
    </header>

    <div class="mt-6 inline-flex rounded-lg border border-border bg-surface p-1">
      <button
        v-for="tab in PERIOD_TABS"
        :key="tab.value"
        type="button"
        class="rounded-md px-5 py-2 text-sm font-medium transition-colors"
        :class="periodType === tab.value
          ? 'bg-primary text-white'
          : 'text-secondary hover:text-text'"
        @click="periodType = tab.value"
      >
        {{ tab.label }}
      </button>
    </div>

    <div
      v-if="loading"
      class="mt-8 rounded border border-border bg-surface p-10 text-center text-secondary"
    >
      加载中…
    </div>

    <div
      v-else
      class="mt-8 grid gap-8 lg:grid-cols-[280px_1fr]"
    >
      <aside>
        <h2 class="font-outfit text-sm font-semibold uppercase tracking-wide text-secondary">
          {{ PERIOD_CONFIG[periodType].label }}时间轴
        </h2>
        <ol class="relative mt-4 space-y-1 before:absolute before:bottom-3 before:left-[13px] before:top-3 before:w-0.5 before:bg-border">
          <li
            v-for="node in timelineNodes"
            :key="node.range.key"
          >
            <button
              type="button"
              class="relative flex w-full items-start gap-3 rounded-lg px-1 py-3 text-left transition-colors"
              :class="activePeriodKey === node.range.key ? 'bg-primary-light' : 'hover:bg-primary-light/40'"
              @click="selectNode(node)"
            >
              <span
                class="relative z-10 mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold"
                :class="nodeStatus(node).className"
              >
                {{ node.range.isCurrent ? '今' : PERIOD_CONFIG[periodType].label.charAt(0) }}
              </span>
              <span class="min-w-0 flex-1">
                <span class="block font-outfit text-sm font-medium text-text">
                  {{ node.range.label }}
                </span>
                <span class="mt-0.5 block text-xs text-secondary">
                  {{ node.works_count }} 条 · {{ nodeStatus(node).label }}
                </span>
              </span>
            </button>
          </li>
        </ol>
      </aside>

      <section class="min-w-0">
        <div
          v-if="worksLoading"
          class="rounded border border-border bg-surface p-10 text-center text-secondary"
        >
          加载中…
        </div>
        <TimelineSummaryPanel
          v-else-if="activeNode"
          :node="activeNode"
          :period="periodType"
          :works="periodWorks"
          :summary="activeSummary"
          :generating="generating"
          @generate="handleGenerate"
          @regenerate="handleRegenerate"
          @save="handleSave"
          @download="handleDownloadCard"
          @view-work="goViewWork"
          @create="goCreate"
        />
      </section>
    </div>

    <div
      v-if="toast"
      class="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded bg-text px-4 py-2 text-sm text-white shadow-lg"
    >
      {{ toast }}
    </div>
  </div>
</template>
