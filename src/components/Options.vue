<template>
  <div class="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 mb-4 sm:mb-6">
    <div class="flex items-center">
      <label className="flex items-center justify-between cursor-pointer min-h-11 gap-2.5 relative">
        <input
          v-model="accented"
          @change="emit('checked', accented)"
          type="checkbox"
          class="peer appearance-none w-5 h-5 sm:w-6 sm:h-6 rounded-md border border-slate-300 bg-slate-300 checked:bg-emerald-500 transition-colors"
        />
        <span class="absolute top-2.5 -left-0.5 sm:sm:top-2 hidden peer-checked:inline">
          <Icon icon="material-symbols:check-small-rounded" class="w-6 h-6 sm:w-7 sm:h-7 text-white" />
        </span>
        <span className="text-lg sm:text-2xl text-gray-900 dark:text-white font-semibold">Accented Beat</span>
      </label>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { ref, watch } from 'vue'

const emit = defineEmits(['checked'])
const props = defineProps({
  defaultAccented: {
    type: Boolean,
    default: false
  }
})

const accented = ref(props.defaultAccented)

// 与父同步
watch(
  () => props.defaultAccented,
  (newVal) => {
    if (newVal !== accented.value) accented.value = newVal
  }
)
</script>
