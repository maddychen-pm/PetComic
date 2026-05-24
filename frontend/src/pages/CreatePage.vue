<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import GenerationProgress from '@/components/GenerationProgress.vue'
import { generationService } from '@/services/generation'
import { petService } from '@/services/pet'
import type { ComicStyle } from '@/types/generation'
import type { Pet } from '@/types/pet'
import { petBreedLabels } from '@/types/pet'
import { loadCreateForm, saveCreateForm } from '@/utils/createFormStorage'

const route = useRoute()
const router = useRouter()

const pets = ref<Pet[]>([])
const selectedPetId = ref<string | 'new'>('new')
const description = ref('')
const selectedStyle = ref<ComicStyle>('q_cartoon')
const uploadedPhotos = ref<{ id: string; file: File; previewUrl: string }[]>([])
const isGenerating = ref(false)
const generationId = ref<string | null>(null)
const progressIndex = ref(0)

let pollTimer: number | null = null

const styles: { value: ComicStyle; title: string; subtitle: string }[] = [
  { value: 'japanese_manga', title: '日漫', subtitle: '经典日本漫画线条' },
  { value: 'q_cartoon', title: 'Q版卡通', subtitle: '可爱夸张，适合搞笑日常' },
  { value: 'watercolor', title: '水彩手绘', subtitle: '柔和手绘水彩' },
]

const descriptionLength = computed(() => description.value.length)
const canSubmit = computed(() =>
  uploadedPhotos.value.length >= 1
  && descriptionLength.value >= 10
  && descriptionLength.value <= 500
  && !isGenerating.value,
)

function getBreedLabel(petId: string) {
  return petBreedLabels[petId] ?? '宠物'
}

function selectPet(petId: string | 'new') {
  selectedPetId.value = petId
}

function handleFileChange(event: Event) {
  const input = event.target as HTMLInputElement
  const files = Array.from(input.files ?? [])
  const remaining = 3 - uploadedPhotos.value.length
  files.slice(0, remaining).forEach((file) => {
    uploadedPhotos.value.push({
      id: crypto.randomUUID(),
      file,
      previewUrl: URL.createObjectURL(file),
    })
  })
  input.value = ''
}

function removePhoto(id: string) {
  const index = uploadedPhotos.value.findIndex((item) => item.id === id)
  if (index >= 0) {
    URL.revokeObjectURL(uploadedPhotos.value[index].previewUrl)
    uploadedPhotos.value.splice(index, 1)
  }
}

function stopPolling() {
  if (pollTimer) {
    window.clearInterval(pollTimer)
    pollTimer = null
  }
}

async function pollGeneration(id: string) {
  const response = await generationService.getGeneration(id)
  const task = response.data

  const stepMap: Record<string, number> = {
    photo_analysis: 0,
    role_extract: 1,
    plot_generate: 2,
    storyboard: 3,
    dialogue: 4,
    image_generate: 5,
    done: 6,
  }
  progressIndex.value = stepMap[task.current_step] ?? 0

  if (task.status === 'completed' && task.result_work_id) {
    stopPolling()
    isGenerating.value = false
    router.push(`/works/${task.result_work_id}`)
  }
}

async function handleSubmit() {
  if (!canSubmit.value) return

  isGenerating.value = true
  progressIndex.value = 0

  saveCreateForm({
    description: description.value,
    style: selectedStyle.value,
    petId: selectedPetId.value,
  })

  const response = await generationService.createGeneration({
    photos: uploadedPhotos.value.map((item) => item.file),
    description: description.value,
    style: selectedStyle.value,
    petId: selectedPetId.value === 'new' ? undefined : selectedPetId.value,
  })

  generationId.value = response.data.id
  stopPolling()

  pollTimer = window.setInterval(async () => {
    if (!generationId.value) return
    generationService.mockAdvanceGeneration(generationId.value)
    await pollGeneration(generationId.value)
  }, 800)

  await pollGeneration(generationId.value)
}

onMounted(async () => {
  const response = await petService.getPets()
  pets.value = response.data.items

  const stored = loadCreateForm()
  if (stored) {
    description.value = stored.description
    if (stored.style === 'japanese_manga' || stored.style === 'q_cartoon' || stored.style === 'watercolor') {
      selectedStyle.value = stored.style
    }
    if (stored.petId === 'new' || pets.value.some((pet) => pet.id === stored.petId)) {
      selectedPetId.value = stored.petId
    }
  }

  const queryPetId = route.query.pet_id
  if (typeof queryPetId === 'string' && pets.value.some((pet) => pet.id === queryPetId)) {
    selectedPetId.value = queryPetId
  }
})

onUnmounted(() => {
  stopPolling()
  uploadedPhotos.value.forEach((item) => URL.revokeObjectURL(item.previewUrl))
})
</script>

<template>
  <div class="mx-auto max-w-[720px] space-y-5 pb-10 pt-2">
    <header>
      <h1 class="font-outfit text-[28px] font-semibold tracking-tight text-text">
        创作漫画
      </h1>
      <p class="mt-2 text-sm text-secondary">
        上传照片，描述日常，选择风格即可生成
      </p>
    </header>

    <section>
      <label class="mb-3 block text-sm font-medium text-text">选择宠物</label>
      <div class="flex flex-wrap gap-3">
        <button
          type="button"
          class="flex min-w-[140px] flex-col items-center justify-center rounded border-2 px-4 py-4 text-sm transition-colors"
          :class="selectedPetId === 'new'
            ? 'border-primary bg-[#FFF7ED]'
            : 'border-border bg-surface hover:border-primary/40'"
          @click="selectPet('new')"
        >
          <span class="mb-2 text-2xl">+</span>
          从照片新建宠物
        </button>

        <button
          v-for="pet in pets"
          :key="pet.id"
          type="button"
          class="flex min-w-[140px] items-center gap-3 rounded border-2 px-4 py-3 text-left text-sm transition-colors"
          :class="selectedPetId === pet.id
            ? 'border-primary bg-[#FFF7ED]'
            : 'border-border bg-surface hover:border-primary/40'"
          @click="selectPet(pet.id)"
        >
          <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-light text-lg">
            🐾
          </span>
          <span>
            <span class="block font-medium text-text">{{ pet.name }}</span>
            <span class="text-secondary">{{ getBreedLabel(pet.id) }}</span>
          </span>
        </button>
      </div>
    </section>

    <section>
      <label class="mb-3 block text-sm font-medium text-text">上传宠物照片</label>
      <label
        class="flex h-[120px] cursor-pointer flex-col items-center justify-center rounded border border-dashed border-border bg-surface text-sm text-secondary transition-colors hover:border-primary hover:text-primary"
      >
        <span class="mb-1 text-xl">↑</span>
        点击或拖拽上传，最多 3 张，单张不超过 5MB
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          class="hidden"
          :disabled="uploadedPhotos.length >= 3 || isGenerating"
          @change="handleFileChange"
        >
      </label>

      <div
        v-if="uploadedPhotos.length > 0"
        class="mt-3 flex flex-wrap gap-3"
      >
        <div
          v-for="photo in uploadedPhotos"
          :key="photo.id"
          class="relative"
        >
          <img
            :src="photo.previewUrl"
            alt="宠物照片预览"
            class="h-20 w-20 rounded object-cover"
          >
          <button
            type="button"
            class="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-white"
            @click="removePhoto(photo.id)"
          >
            ×
          </button>
        </div>
      </div>
    </section>

    <section>
      <label
        for="description"
        class="mb-3 block text-sm font-medium text-text"
      >描述今日日常</label>
      <div class="relative">
        <textarea
          id="description"
          v-model="description"
          rows="5"
          maxlength="500"
          :disabled="isGenerating"
          class="w-full resize-none rounded border border-border bg-surface px-4 py-3 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          placeholder="今天年糕趁我不注意，偷吃了桌上的小鱼干，被发现后装无辜，最后还舔了舔嘴巴。"
        />
        <span class="absolute bottom-3 right-3 text-xs text-secondary">
          {{ descriptionLength }} / 500
        </span>
      </div>
    </section>

    <section>
      <label class="mb-3 block text-sm font-medium text-text">选择漫画风格</label>
      <div class="grid gap-4 sm:grid-cols-3">
        <button
          v-for="style in styles"
          :key="style.value"
          type="button"
          class="rounded border-2 px-4 py-4 text-left transition-colors"
          :class="selectedStyle === style.value
            ? 'border-primary bg-[#FFF7ED]'
            : 'border-border bg-surface hover:border-primary/40'"
          :disabled="isGenerating"
          @click="selectedStyle = style.value"
        >
          <span class="block font-medium text-text">{{ style.title }}</span>
          <span class="mt-1 block text-xs text-secondary">{{ style.subtitle }}</span>
        </button>
      </div>
    </section>

    <section>
      <label class="mb-3 block text-sm font-medium text-text">漫画模式</label>
      <span class="inline-block rounded bg-[#F4F4F5] px-3 py-1.5 text-sm text-secondary">
        日常搞笑
      </span>
    </section>

    <GenerationProgress
      v-if="isGenerating"
      :active-index="progressIndex"
    />

    <button
      type="button"
      class="h-12 w-full rounded bg-primary text-base font-medium text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-50"
      :disabled="!canSubmit"
      @click="handleSubmit"
    >
      生成漫画
    </button>
  </div>
</template>
