<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import WorkThumbnail from '@/components/WorkThumbnail.vue'
import { petService } from '@/services/pet'
import { workService } from '@/services/work'
import type { Pet } from '@/types/pet'
import type { WorkListItem } from '@/types/work'
import { formatWorkTime, styleLabels } from '@/types/work'
import { saveCreateForm } from '@/utils/createFormStorage'

const router = useRouter()

const pets = ref<Pet[]>([])
const works = ref<WorkListItem[]>([])
const selectedPetId = ref('')
const loading = ref(true)

const filteredWorks = computed(() => works.value)

async function fetchPets() {
  const response = await petService.getPets()
  pets.value = response.data.items
}

async function fetchWorks() {
  loading.value = true
  try {
    const response = await workService.getWorks({
      pet_id: selectedPetId.value || undefined,
    })
    works.value = response.data.items
  } finally {
    loading.value = false
  }
}

function goView(id: string) {
  router.push(`/works/${id}`)
}

async function goEdit(work: WorkListItem) {
  const detailRes = await workService.getWork(work.id)
  if (detailRes.code === 200) {
    saveCreateForm({
      description: detailRes.data.description,
      style: detailRes.data.style,
      petId: detailRes.data.pet_id,
    })
  }
  router.push('/create')
}

watch(selectedPetId, fetchWorks)

onMounted(async () => {
  await fetchPets()
  await fetchWorks()
})
</script>

<template>
  <div class="pb-10">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <h1 class="font-outfit text-[28px] font-semibold tracking-tight text-text">
        历史作品
      </h1>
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
    </div>

    <div
      v-if="loading"
      class="mt-8 rounded border border-border bg-surface p-10 text-center text-secondary"
    >
      加载中…
    </div>

    <div
      v-else-if="filteredWorks.length === 0"
      class="mt-8 rounded border border-border bg-surface p-10 text-center text-secondary"
    >
      暂无历史作品
    </div>

    <div
      v-else
      class="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      <article
        v-for="work in filteredWorks"
        :key="work.id"
        class="overflow-hidden rounded border border-border bg-surface shadow-sm"
      >
        <div class="h-28 overflow-hidden">
          <WorkThumbnail :comic-id="work.id" />
        </div>
        <div class="p-4">
          <h2 class="font-outfit text-base font-medium text-text">
            {{ work.title }}
          </h2>
          <p class="mt-1 text-xs text-secondary">
            {{ work.pet_name }} · {{ styleLabels[work.style] }} · {{ formatWorkTime(work.created_at) }}
          </p>
          <div class="mt-4 flex gap-2">
            <button
              type="button"
              class="rounded border border-border px-3 py-1.5 text-xs text-text hover:border-primary hover:text-primary"
              @click="goView(work.id)"
            >
              查看
            </button>
            <button
              type="button"
              class="rounded border border-border px-3 py-1.5 text-xs text-text hover:border-primary hover:text-primary"
              @click="goEdit(work)"
            >
              再次编辑
            </button>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>
