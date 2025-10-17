<template>
  <div class="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 mb-4 sm:mb-6">
    <div class="flex items-center justify-between">
      <div class="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white uppercase">Beat</div>
      <div class="flex items-center gap-3 sm:gap-4">
        <button
          @click="decrement"
          class="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 active:scale-95 flex items-center justify-center text-xl sm:text-2xl text-gray-600 dark:text-gray-300 transition-all"
        >
          <Icon icon="line-md:minus" />
        </button>
        <div
          class="text-2xl sm:text-3xl font-bold text-orange-500 dark:text-amber-500 min-w-[2.5rem] sm:min-w-[3rem] text-center"
        >
          {{ beats }}
        </div>
        <button
          @click="increment"
          class="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 active:scale-95 flex items-center justify-center text-xl sm:text-2xl text-gray-600 dark:text-gray-300 transition-all"
        >
          <Icon icon="line-md:plus" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Icon } from '@iconify/vue'

const emit = defineEmits(['decrement', 'increment'])
const props = defineProps({
  defaultBeats: {
    type: Number,
    default: 4
  }
})

const beats = ref(props.defaultBeats)

const increment = () => {
  beats.value = Math.min(12, beats.value + 1)
  emit('decrement', beats.value)
}

const decrement = () => {
  beats.value = Math.max(1, beats.value - 1)
  emit('increment', beats.value)
}
</script>
