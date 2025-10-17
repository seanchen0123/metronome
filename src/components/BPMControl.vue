<template>
  <div class="bg-white dark:bg-gray-800 rounded-2xl sm:rounded-3xl shadow-lg p-6 sm:p-8 mb-4 sm:mb-6">
    <div class="text-center mb-4 sm:mb-6">
      <div class="text-xs sm:text-sm dark:text-gray-400 mb-2 sm:mb-3">
        <span class="px-2 py-1  rounded-sm tracking-widest text-gray-500 dark:text-gray-400 bg-slate-100 dark:bg-slate-700">BPM</span>
      </div>
      <div class="text-8xl sm:text-9xl font-bold text-gray-900 dark:text-white mb-1 sm:mb-2">
        {{ bpm }}
      </div>
      <div class="text-base sm:text-lg text-gray-500 dark:text-gray-300">{{ getTempoLabel }}</div>
    </div>

    <div class="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
      <button
        @click="decrement"
        class="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 active:scale-95 flex items-center justify-center text-xl sm:text-2xl text-gray-600 dark:text-gray-300 transition-all"
      >
        <Icon icon="line-md:minus" />
      </button>
      <input
        v-model="bpm"
        @change="emit('slider', bpm)"
        type="range"
        min="30"
        max="240"
        class="flex-1 h-2 bg-gray-200
      dark:bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
        :style="{
          background: `linear-gradient(to right, #f97316 0%, #f97316 ${((bpm - 30) / 210) * 100}%, #e5e7eb ${
            ((bpm - 30) / 210) * 100
          }%, #e5e7eb 100%)`
        }"
      />
      <button
        @click="increment"
        class="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 active:scale-95 flex items-center justify-center text-xl sm:text-2xl text-gray-600 dark:text-gray-300 transition-all"
      >
        <Icon icon="line-md:plus" />
      </button>
    </div>

    <div class="flex items-center justify-center mb-2">
      <div class="flex gap-2.5">
        <div v-for="i in beats" :key="i" class="w-4 h-4 sm:w-6 sm:h-6 rounded-full transition-all" :class="[i === currentBeat ? 'bg-orange-500 scale-125' : 'bg-gray-300 dark:bg-gray-600']" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'

const emit = defineEmits(['increment', 'decrement', 'slider'])
const props = defineProps({
  isPlaying: {
    type: Boolean,
    default: false
  },
  defaultBpm: {
    type: Number,
    default: 120
  },
  beats: {
    type: Number,
    required: true
  },
  currentBeat: {
    type: Number,
    required: true
  }
})

const bpm = ref(props.defaultBpm)

const increment = () => {
  bpm.value = Math.min(240, bpm.value + 1)
  emit('increment', bpm.value)
}
const decrement = () => {
  bpm.value = Math.max(30, bpm.value - 1)
  emit('decrement', bpm.value)
}

const getTempoLabel = computed(() => {
  if (bpm.value < 60) return 'Largo'
  if (bpm.value < 76) return 'Adagio'
  if (bpm.value < 108) return 'Andante'
  if (bpm.value < 120) return 'Moderato'
  if (bpm.value < 156) return 'Allegro'
  if (bpm.value < 176) return 'Vivace'
  return 'Presto'
})


// 与父同步
watch(
  () => props.defaultBpm,
  (newVal) => {
    if (newVal !== bpm.value) bpm.value = newVal
  }
)
// watch(() => props.currentBeat, (newVal) => {
//   console.log(newVal)
// })
</script>
