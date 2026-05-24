<script setup lang="ts">
import { computed, ref } from 'vue'
import { getComicMergedImage, getComicThumbImage } from '@/utils/comicAssets'

const props = withDefaults(
  defineProps<{
    comicId?: string
    variant?: 'mini' | 'grid' | 'merged'
    size?: 'sm' | 'md' | 'lg'
    fallbackSrc?: string
  }>(),
  {
    variant: 'grid',
    size: 'md',
    comicId: undefined,
    fallbackSrc: undefined,
  },
)

const imageError = ref(false)

const imageSrc = computed(() => {
  if (imageError.value) return props.fallbackSrc ?? null
  if (props.fallbackSrc && !props.comicId) return props.fallbackSrc
  if (!props.comicId) return props.fallbackSrc ?? null
  if (props.variant === 'merged') {
    return getComicMergedImage(props.comicId) ?? props.fallbackSrc ?? null
  }
  return getComicThumbImage(props.comicId) ?? props.fallbackSrc ?? null
})

function handleImageError() {
  imageError.value = true
}

const imageClass = computed(() => {
  if (props.variant === 'merged') {
    return 'w-full max-w-[640px] rounded border-2 border-primary object-contain shadow-sm aspect-[640/520] bg-surface'
  }
  if (props.variant === 'mini') {
    return 'h-full w-full object-cover object-top'
  }
  if (props.size === 'lg') return 'w-[280px] rounded border-2 border-primary object-cover'
  if (props.size === 'md') return 'w-full max-w-[320px] rounded border border-border object-cover'
  return 'w-[140px] rounded border-2 border-primary object-cover'
})

const wrapperClass = computed(() => {
  if (props.variant === 'merged') return 'flex justify-center'
  if (props.variant === 'mini') return 'h-full w-full overflow-hidden'
  return 'flex justify-center'
})
</script>

<template>
  <div :class="wrapperClass">
    <img
      v-if="imageSrc"
      :src="imageSrc"
      :alt="`${comicId ?? 'comic'} preview`"
      :class="imageClass"
      loading="lazy"
      @error="handleImageError"
    >
    <div
      v-else-if="variant === 'merged'"
      class="flex aspect-[640/520] w-full max-w-[640px] items-center justify-center rounded border-2 border-dashed border-border bg-surface text-sm text-secondary"
    >
      漫画图片加载中…
    </div>
  </div>
</template>
