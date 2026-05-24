<script setup lang="ts">
import { computed } from 'vue'
import { getPetAvatarImage } from '@/utils/comicAssets'

const props = defineProps<{
  petId?: string
  size?: 'sm' | 'md' | 'lg'
}>()

const avatarSrc = computed(() => (props.petId ? getPetAvatarImage(props.petId) : null))

const sizeClass = computed(() => {
  if (props.size === 'lg') return 'h-20 w-20'
  if (props.size === 'md') return 'h-16 w-16'
  return 'h-10 w-10'
})
</script>

<template>
  <img
    v-if="avatarSrc"
    :src="avatarSrc"
    alt="宠物头像"
    class="shrink-0 rounded-full object-cover ring-2 ring-primary/20"
    :class="sizeClass"
  >
  <div
    v-else
    class="flex shrink-0 items-center justify-center rounded-full bg-primary-light text-primary"
    :class="[sizeClass, size === 'lg' ? 'text-3xl' : size === 'md' ? 'text-2xl' : 'text-lg']"
  >
    🐾
  </div>
</template>
