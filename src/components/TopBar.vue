<template>
  <div class="flex items-center justify-between mb-6 sm:mb-8">
    <div class="flex items-center gap-2 sm:gap-3">
      <h1 class="text-lg sm:text-2xl font-bold text-orange-500">METRONOME</h1>
    </div>
    <button
      @click="toggleTheme"
      class="w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-white dark:bg-gray-800 shadow-lg flex items-center justify-center text-lg sm:text-xl transition-all active:scale-95"
    >
      <Icon v-if="isDark" icon="material-symbols:light-mode-rounded" class="w-6 h-6 text-amber-500" />
      <Icon v-if="!isDark" icon="material-symbols-light:dark-mode-rounded" class="w-6 h-6 text-amber-500" />
    </button>
  </div>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { ref } from 'vue'

defineProps({
  isDark: Boolean
})


const isDark = ref(document.documentElement.classList.contains('dark'))

function toggleTheme() {
  isDark.value = !isDark.value
  const root = document.documentElement

  if (isDark.value) {
    root.classList.add('dark')
    localStorage.setItem('metronome-theme', 'dark')
  } else {
    root.classList.remove('dark')
    localStorage.setItem('metronome-theme', 'light')
  }
}
</script>
