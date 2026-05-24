<script setup lang="ts">
import ComicVisual from '@/components/ComicVisual.vue'

defineProps<{
  comicId: string
}>()
</script>

<template>
  <div class="h-28 overflow-hidden bg-[#FFF7ED]">
    <ComicVisual
      :comic-id="comicId"
      variant="mini"
    />
  </div>
</template>
