<template>
  <div
    class="max-w-3xl mx-auto h-full bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 transition-colors"
  >
    <router-view />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'

onMounted(() => {
  if (/iPhone|iPad|iPod/.test(navigator.userAgent)) {
    let lastTouchEnd = 0
    document.addEventListener(
      'touchend',
      function (event) {
        const now = Date.now()
        if (now - lastTouchEnd <= 200) {
          event.preventDefault() // 阻止双击触发缩放
        }
        lastTouchEnd = now
      },
      false
    )
  }
})
</script>
