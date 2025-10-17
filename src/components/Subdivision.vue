<template>
  <div class="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6">
    <div class="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white mb-5 sm:mb-7">Subdivisions</div>
    <div class="grid grid-cols-5 gap-2 sm:gap-3">
      <button
        v-for="sub in subdivisions"
        :key="sub.id"
        @click="$emit('select', sub)"
        class=" aspect-square rounded-xl sm:rounded-2xl flex items-center justify-center text-xl sm:text-2xl transition-all min-h-[44px]"
        :class="[
          selected.id === sub.id
            ? 'bg-orange-500 text-white shadow-lg scale-105'
            : 'text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-600 active:scale-95'
        ]"
        :title="sub.name"
      >
        <img :src="getImageUrl(sub.icon, 'webp')" class="w-10 h-10 sm:w-14 sm:h-14" :class="[selected.id === sub.id ? 'invert' : 'invert-0 dark:invert-[55%]']" :alt="sub.name" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { type Subdivision } from '@/types';

const props = defineProps({
  subdivisions: {
    type: Array as () => Subdivision[],
    required: true
  },
  selected: {
    type: Object as () => Subdivision,
    required: true
  }
})

const getImageUrl = (name: string, suffix: string) => {
  return new URL(`../assets/images/${name}.${suffix}`, import.meta.url).href
}
</script>
