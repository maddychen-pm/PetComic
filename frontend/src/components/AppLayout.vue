<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const navItems = [
  { key: 'home', label: '首页', to: '/' },
  { key: 'create', label: '创作漫画', to: '/create' },
  { key: 'history', label: '历史作品', to: '/history' },
  { key: 'timeline', label: '陪伴时光轴', to: '/timeline' },
  { key: 'pets', label: '我的宠物', to: '/pets' },
]

const activeNavKey = computed(() => (route.meta.navKey as string) || 'home')

function isActive(key: string) {
  return activeNavKey.value === key
}

function goCreate() {
  router.push('/create')
}
</script>

<template>
  <div class="min-h-screen bg-background">
    <header class="sticky top-0 z-50 border-b border-border bg-surface/95 backdrop-blur-sm">
      <div class="mx-auto flex h-16 max-w-content items-center justify-between px-6 lg:px-8">
        <div class="flex items-center gap-10">
          <router-link
            to="/"
            class="flex items-center gap-2 font-outfit text-xl font-bold text-text"
          >
            <span class="flex h-8 w-8 items-center justify-center rounded bg-primary-light text-lg">
              🐾
            </span>
            PetComic
          </router-link>

          <nav class="hidden items-center gap-1 md:flex">
            <router-link
              v-for="item in navItems"
              :key="item.key"
              :to="item.to"
              class="rounded px-4 py-2 text-sm font-medium transition-colors"
              :class="isActive(item.key)
                ? 'bg-primary-light text-primary'
                : 'text-secondary hover:bg-primary-light/50 hover:text-text'"
            >
              {{ item.label }}
            </router-link>
          </nav>
        </div>

        <button
          type="button"
          class="rounded bg-primary px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
          @click="goCreate"
        >
          开始创作
        </button>
      </div>

      <nav class="flex gap-1 overflow-x-auto border-t border-border px-4 py-2 md:hidden">
        <router-link
          v-for="item in navItems"
          :key="item.key"
          :to="item.to"
          class="shrink-0 rounded px-3 py-1.5 text-sm font-medium transition-colors"
          :class="isActive(item.key)
            ? 'bg-primary-light text-primary'
            : 'text-secondary'"
        >
          {{ item.label }}
        </router-link>
      </nav>
    </header>

    <main class="mx-auto max-w-content px-6 py-8 lg:px-8">
      <router-view />
    </main>
  </div>
</template>
