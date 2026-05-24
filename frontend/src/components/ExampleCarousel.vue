<script setup lang="ts">
import type { ExampleComic } from '@/types/example'
import ComicVisual from '@/components/ComicVisual.vue'
import { styleLabels } from '@/types/work'

defineProps<{
  items: ExampleComic[]
}>()
</script>

<template>
  <section>
    <h2 class="font-outfit text-xl font-semibold tracking-tight text-text">
      看看其他铲屎官的作品
    </h2>

    <div class="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <article
        v-for="item in items"
        :key="item.id"
        class="overflow-hidden rounded border border-border bg-surface shadow-sm"
      >
        <div class="h-36 overflow-hidden bg-[#FFF7ED]">
          <ComicVisual
            :comic-id="item.id"
            variant="mini"
          />
        </div>
        <div class="p-4">
          <h3 class="font-outfit text-base font-medium text-text">
            {{ item.title }}
          </h3>
          <p class="mt-1 text-xs text-secondary">
            {{ item.pet_name }} · {{ styleLabels[item.style] }}
          </p>
        </div>
      </article>
    </div>
  </section>
</template>
