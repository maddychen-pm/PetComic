<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import PetAvatar from '@/components/PetAvatar.vue'
import { petService } from '@/services/pet'
import type { Pet } from '@/types/pet'
import { petBreedLabels } from '@/types/pet'

const router = useRouter()
const pets = ref<Pet[]>([])
const loading = ref(true)

function getBreedLabel(petId: string) {
  return petBreedLabels[petId] ?? '宠物'
}

function goDetail(id: string) {
  router.push(`/pets/${id}`)
}

function goCreate() {
  router.push('/create')
}

onMounted(async () => {
  try {
    const response = await petService.getPets()
    pets.value = response.data.items
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="pb-10">
    <h1 class="font-outfit text-[28px] font-semibold tracking-tight text-text">
      我的宠物
    </h1>

    <div
      v-if="loading"
      class="mt-8 rounded border border-border bg-surface p-10 text-center text-secondary"
    >
      加载中…
    </div>

    <div
      v-else-if="pets.length === 0"
      class="mt-8 rounded border border-border bg-surface p-12 text-center"
    >
      <p class="text-secondary">
        还没有宠物档案，上传照片创作第一只毛孩子吧
      </p>
      <button
        type="button"
        class="mt-6 h-11 rounded bg-primary px-6 text-sm font-medium text-white hover:opacity-90"
        @click="goCreate"
      >
        去创作漫画
      </button>
    </div>

    <div
      v-else
      class="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      <button
        v-for="pet in pets"
        :key="pet.id"
        type="button"
        class="rounded border border-border bg-surface p-6 text-left shadow-sm transition-colors hover:border-primary"
        @click="goDetail(pet.id)"
      >
        <PetAvatar
          size="md"
          :pet-id="pet.id"
        />
        <h2 class="mt-4 font-outfit text-xl font-medium text-text">
          {{ pet.name }}
        </h2>
        <span class="mt-2 inline-block rounded bg-[#FFF7ED] px-2.5 py-1 text-xs text-primary">
          {{ getBreedLabel(pet.id) }}
        </span>
        <p class="mt-3 text-sm text-secondary">
          {{ pet.personality }}
        </p>
        <p class="mt-2 text-xs text-secondary">
          {{ pet.work_count }} 部作品
        </p>
      </button>
    </div>
  </div>
</template>
