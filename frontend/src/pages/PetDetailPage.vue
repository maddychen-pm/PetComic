<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PetAvatar from '@/components/PetAvatar.vue'
import WorkThumbnail from '@/components/WorkThumbnail.vue'
import { petService } from '@/services/pet'
import type { PetDetail } from '@/types/pet'
import { petBreedLabels, speciesLabels } from '@/types/pet'
import type { WorkListItem } from '@/types/work'
import { formatWorkTime } from '@/types/work'

const route = useRoute()
const router = useRouter()

const pet = ref<PetDetail | null>(null)
const works = ref<WorkListItem[]>([])
const loading = ref(true)
const saving = ref(false)

const editName = ref('')
const editPersonality = ref('')
const editCatchphrase = ref('')

const petId = computed(() => route.params.id as string)

function getBreedLabel(id: string) {
  return petBreedLabels[id] ?? speciesLabels.cat
}

async function fetchData() {
  loading.value = true
  try {
    const [petRes, worksRes] = await Promise.all([
      petService.getPet(petId.value),
      petService.getPetWorks(petId.value),
    ])
    if (petRes.code === 200) {
      pet.value = petRes.data
      editName.value = petRes.data.name
      editPersonality.value = petRes.data.personality
      editCatchphrase.value = petRes.data.catchphrase
    }
    if (worksRes.code === 200) {
      works.value = worksRes.data.items
    }
  } finally {
    loading.value = false
  }
}

async function handleSave() {
  if (!pet.value || saving.value) return
  saving.value = true
  try {
    const response = await petService.updatePet(petId.value, {
      name: editName.value,
      personality: editPersonality.value,
      catchphrase: editCatchphrase.value,
    })
    if (response.code === 200 && pet.value) {
      pet.value = {
        ...pet.value,
        name: response.data.name,
        personality: response.data.personality,
        catchphrase: response.data.catchphrase,
        updated_at: response.data.updated_at,
      }
    }
  } finally {
    saving.value = false
  }
}

function goCreateForPet() {
  router.push({ path: '/create', query: { pet_id: petId.value } })
}

function goWork(id: string) {
  router.push(`/works/${id}`)
}

onMounted(fetchData)
</script>

<template>
  <div class="mx-auto max-w-[800px] pb-10">
    <nav class="text-sm text-secondary">
      <router-link
        to="/pets"
        class="hover:text-primary"
      >
        我的宠物
      </router-link>
      <span class="mx-2">></span>
      <span class="text-text">{{ pet?.name ?? '…' }}</span>
    </nav>

    <div
      v-if="loading"
      class="mt-8 rounded border border-border bg-surface p-10 text-center text-secondary"
    >
      加载中…
    </div>

    <template v-else-if="pet">
      <article class="mt-6 rounded border border-border bg-surface p-8">
        <div class="flex flex-col gap-6 sm:flex-row">
          <PetAvatar
            size="lg"
            :pet-id="pet.id"
          />
          <div class="flex-1 space-y-4">
            <div>
              <label class="mb-1 block text-xs text-secondary">名字</label>
              <input
                v-model="editName"
                type="text"
                class="w-full rounded border border-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
            </div>
            <div>
              <span class="inline-block rounded bg-[#FFF7ED] px-2.5 py-1 text-xs text-primary">
                {{ getBreedLabel(pet.id) }}
              </span>
            </div>
            <div>
              <label class="mb-1 block text-xs text-secondary">性格</label>
              <input
                v-model="editPersonality"
                type="text"
                class="w-full rounded border border-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
            </div>
            <div>
              <label class="mb-1 block text-xs text-secondary">口头禅</label>
              <input
                v-model="editCatchphrase"
                type="text"
                class="w-full rounded border border-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
            </div>
            <button
              type="button"
              class="rounded border border-border px-4 py-2 text-sm text-text hover:border-primary hover:text-primary"
              :disabled="saving"
              @click="handleSave"
            >
              {{ saving ? '保存中…' : '保存修改' }}
            </button>
          </div>
        </div>
      </article>

      <button
        type="button"
        class="mt-6 h-11 w-[200px] rounded bg-primary text-sm font-medium text-white hover:opacity-90"
        @click="goCreateForPet"
      >
        为 TA 创作漫画
      </button>

      <section class="mt-8">
        <h2 class="font-outfit text-lg font-semibold text-text">
          历史作品
        </h2>
        <div
          v-if="works.length === 0"
          class="mt-4 text-sm text-secondary"
        >
          暂无历史作品
        </div>
        <div
          v-else
          class="mt-4 flex gap-4 overflow-x-auto pb-2"
        >
          <button
            v-for="work in works"
            :key="work.id"
            type="button"
            class="w-[200px] shrink-0 overflow-hidden rounded border border-border bg-surface text-left transition-colors hover:border-primary"
            @click="goWork(work.id)"
          >
            <WorkThumbnail :comic-id="work.id" />
            <div class="p-4">
              <p class="font-outfit text-sm font-medium text-text">
                {{ work.title }}
              </p>
              <p class="mt-1 text-xs text-secondary">
                {{ formatWorkTime(work.created_at) }}
              </p>
            </div>
          </button>
        </div>
      </section>
    </template>

    <div
      v-else
      class="mt-8 rounded border border-border bg-surface p-10 text-center text-secondary"
    >
      宠物不存在
    </div>
  </div>
</template>
