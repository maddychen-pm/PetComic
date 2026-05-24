<script setup lang="ts">
defineProps<{
  size?: 'sm' | 'md' | 'lg'
}>()

const panelTints = ['#FFF7ED', '#FEF3C7', '#FFEDD5', '#FCE7F3']
</script>

<template>
  <div
    class="grid grid-cols-2 gap-2"
    :class="{
      'w-[140px]': size === 'sm' || !size,
      'w-[160px]': size === 'md',
      'w-[180px]': size === 'lg',
    }"
  >
    <div
      v-for="(tint, index) in panelTints"
      :key="index"
      class="flex aspect-square items-center justify-center rounded border-2 border-primary text-lg"
      :style="{ backgroundColor: tint }"
    >
      🐾
    </div>
  </div>
</template>
