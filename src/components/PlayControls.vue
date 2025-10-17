<template>
  <div class="flex gap-3 sm:gap-4 mb-4 sm:mb-6">
    <button
      @click="togglePlay"
      class="flex-1 bg-emerald-500 hover bg-emeralderald-500:bg-emerald-600 active bg-emerald-500:bg-em-700 text-white rounded-xl sm:rounded-2xl py-3 sm:py-4 px-4 sm:px-6 flex items-center justify-center gap-2 sm:gap-3 font-medium transition-all shadow-lg active:scale-95"
    >
      <Icon v-if="isPlaying" icon="material-symbols:pause-rounded" class="w-8 h-8 sm:w-8 sm:h-8" />
      <Icon v-else icon="material-symbols:play-arrow-rounded" class="w-8 h-8" />
      <span class="text-lg sm:text-xl uppercase tracking-wider">{{ isPlaying ? 'Pause' : 'Play' }}</span>
    </button>
    <button
      @click="stopPlay"
      class="flex-1 bg-rose-500 hover:bg-rose-600 active:bg-rose-700 text-white rounded-xl sm:rounded-2xl py-3 sm:py-4 px-4 sm:px-6 flex items-center justify-center gap-2 sm:gap-3 font-medium transition-all shadow-lg active:scale-95"
    >
      <Icon icon="material-symbols:stop-rounded" class="w-8 h-8" />
      <span class="text-lg sm:text-xl uppercase tracking-wider">Stop</span>
    </button>
  </div>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'

const emit = defineEmits(['togglePlay', 'stopPlay'])
const props = defineProps({
  isPlaying: {
    type: Boolean,
    required: true
  }
})

const togglePlay = () => {
  emit('togglePlay')
}

const stopPlay = () => {
  emit('stopPlay')
}
</script>
