<template>
  <div class="h-full">
    <div class="max-w-2xl mx-auto p-4 sm:p-6 pb-8">
      <TopBar :isDark="isDark" />
      <BPMControl
        :default-bpm="bpm"
        :beats="beats"
        :current-beat="currentUiBeat"
        :is-playing="isPlaying"
        @increment="val => (bpm = val)"
        @decrement="val => (bpm = val)"
        @slider="
          val => {
            // console.log(val)
            bpm = Number(val)
          }
        "
        @toggle-dark="isDark = !isDark"
      />
      <PlayControls :is-playing="isPlaying" @toggle-play="togglePlay" @stop-play="stopPlay" />
      <BeatsControl :default-beats="beats" @increment="val => (beats = val)" @decrement="val => (beats = val)" />
      <Options :default-accented="accented" @checked="val => (accented = val)" />
      <Subdivision :subdivisions="SUBDIVISIONS" :selected="currentSub" @select="handleSubSelect" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, type Ref } from 'vue'
import TopBar from '@/components/TopBar.vue'
import BPMControl from '@/components/BPMControl.vue'
import PlayControls from '@/components/PlayControls.vue'
import BeatsControl from '@/components/BeatsControl.vue'
import Options from '@/components/Options.vue'
import Subdivision from '@/components/Subdivision.vue'
import { SUBDIVISIONS } from '@/constants'
import type { Subdivision as SubdivisionType } from '@/types'

const isDark = ref(false)
const bpm = ref(70)
const beats = ref(4)
const isPlaying = ref(false)
const accented = ref(true)
const currentSub = ref(SUBDIVISIONS[0]!)

// 初始值为0，表示静止状态，播放时会变成 1, 2, 3, 4...
const currentUiBeat: Ref<number> = ref(0)

// Web Audio API 的核心
let audioContext: AudioContext | null = null

// 下一个节拍的精确时间
let nextNoteTime: number = 0.0

// 当前节拍计数器 (例如 4/4 拍中的 1, 2, 3, 4)
let currentBeatInBar: number = 1

// 调度器的 lookahead 时间，单位秒
const scheduleAheadTime: number = 0.1

// 调度器 Timer 的 ID，用于暂停。在浏览器环境中，setInterval 返回的是一个 number
let schedulerTimerID: number | null = null

// --- Web Audio API 相关函数 ---

/**
 * 初始化 AudioContext。
 * 必须在用户交互（如点击事件）后调用以符合浏览器音频策略。
 */
function initAudioContext(): void {
  if (!audioContext) {
    // 兼容旧版浏览器
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext
    if (!AudioContext) {
      console.error('Web Audio API is not supported in this browser.')
      return
    }
    audioContext = new AudioContext()
  }

  // 如果 context 处于暂停状态，则恢复它
  if (audioContext.state === 'suspended') {
    audioContext.resume()
  }
}

/**
 * 安排播放一个节拍音
 * @param beatNumber 当前是第几拍
 * @param time 声音响起的精确时间 (由 audioContext.currentTime 提供)
 * @param subIndex 细分节奏的索引，例如 4/4 拍中的 1/4
 */
function scheduleNote(beatNumber: number, time: number, subIndex = 0): void {
  if (!audioContext) return

  // 创建一个振荡器 (发声源)
  const osc = audioContext.createOscillator()
  const gainNode = audioContext.createGain()

  // 设置音调
  if (beatNumber === 1 && subIndex === 0 && accented.value) {
    osc.frequency.setValueAtTime(880.0, time)
    gainNode.gain.setValueAtTime(1.0, time)
  } else if (subIndex === 0) {
    osc.frequency.setValueAtTime(440.0, time)
    gainNode.gain.setValueAtTime(0.8, time)
  } else {
    osc.frequency.setValueAtTime(330.0, time)
    gainNode.gain.setValueAtTime(0.6, time)
  }

  // 设置音量包络，做一个快速的淡出，避免爆音
  gainNode.gain.setValueAtTime(1, time)
  gainNode.gain.exponentialRampToValueAtTime(0.001, time + 0.05)

  // 连接音频图： Oscillator -> Gain -> Destination (扬声器)
  osc.connect(gainNode)
  gainNode.connect(audioContext.destination)

  // 安排声音在指定时间开始和停止
  osc.start(time)
  osc.stop(time + 0.05)
}

/**
 * 调度器函数：循环检查并提前安排未来的节拍
 */
function scheduler(): void {
  if (!audioContext) return

  while (nextNoteTime < audioContext.currentTime + scheduleAheadTime) {
    const secondsPerMainBeat = 60.0 / bpm.value
    const pattern = currentSub.value.patterns

    // 1. 计算出当前节拍需要播放的精确时间
    const timeToPlay = nextNoteTime

    // 2. 计算出需要延迟多久来更新UI (单位：毫秒)
    const delay = (timeToPlay - audioContext.currentTime) * 1000

    // 3. 使用 setTimeout 来精确地在节拍点更新UI
    // 我们把将要播放的拍号（currentBeatInBar）保存到一个临时变量中
    const beatToDisplay = currentBeatInBar
    setTimeout(() => {
      currentUiBeat.value = beatToDisplay
    }, delay)

    // --- 根据pattern播放每个子音 ---
    let accumulated = 0
    for (let i = 0; i < pattern.length; i++) {
      const subTime = nextNoteTime + accumulated * secondsPerMainBeat
      scheduleNote(currentBeatInBar, subTime, i)
      accumulated += pattern[i]!
    }

    // 5. 推进时间和节拍计数器，为下一次调度做准备
    nextNoteTime += secondsPerMainBeat
    currentBeatInBar++
    if (currentBeatInBar > beats.value) {
      currentBeatInBar = 1
    }
  }
}

/**
 * 播放/暂停的总控制函数
 */
function togglePlay(): void {
  initAudioContext()
  if (!audioContext) return

  isPlaying.value = !isPlaying.value

  if (isPlaying.value) {
    // ---- 状态从 暂停/停止 -> 播放 ----

    const now = audioContext.currentTime

    if (nextNoteTime === 0.0) {
      // 初次启动
      nextNoteTime = now + 0.1
      currentBeatInBar = 1
    } else {
      // ✅ 从暂停恢复时重新对齐时间
      // 保持节拍编号不变，但从当前时间稍后继续
      const offset = 0.1 // 给调度一点余量
      nextNoteTime = now + offset
    }

    schedulerTimerID = window.setInterval(scheduler, 25)
  } else {
    // ---- 状态从 播放 -> 暂停 ----
    if (schedulerTimerID !== null) {
      clearInterval(schedulerTimerID)
      schedulerTimerID = null
    }
  }
}

/**
 * 【新增】完全停止并重置节拍器的函数
 */
function stopPlay(): void {
  isPlaying.value = false
  if (schedulerTimerID !== null) {
    clearInterval(schedulerTimerID)
    schedulerTimerID = null
  }

  // 将所有状态重置为初始值
  nextNoteTime = 0.0
  currentBeatInBar = 1
  currentUiBeat.value = 0 // 重置UI
}

const handleSubSelect = (val: SubdivisionType) => {
  currentSub.value = val
}

// 监听 BPM 变化，BPM 的新值会被 scheduler() 自动获取并用于下次计算
// 无需在这里做特殊处理
watch([bpm, beats], ([newBpm, newBeats]) => {
  console.log(`BPM changed to: ${newBpm}, Beats changed to: ${newBeats}`)
})
</script>

<style>
.slider::-webkit-slider-thumb {
  appearance: none;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #f97316;
  cursor: pointer;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

.slider::-moz-range-thumb {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #f97316;
  cursor: pointer;
  border: none;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

@media (min-width: 640px) {
  .slider::-webkit-slider-thumb {
    width: 24px;
    height: 24px;
  }
  .slider::-moz-range-thumb {
    width: 24px;
    height: 24px;
  }
}
</style>
