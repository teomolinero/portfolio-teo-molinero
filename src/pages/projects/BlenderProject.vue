<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { Undo2 } from 'lucide-vue-next';

const showCarousel = ref(false)
const viewportRef = ref<HTMLElement | null>(null)
const viewportWidth = ref(0)
const offsetPx = ref(0)
const isDragging = ref(false)

let animationFrameId: number | null = null
let lastTs = 0
let loopReady = false
let dragStartX = 0
let dragStartOffset = 0
let activePointerId: number | null = null
const autoSpeedPxPerSec = 140

const blenderImages = [
  'bici2.png',
  'bici3.png',
  'bici4.png',
  'eseblack.png',
  'ESEDEF.png',
  'HDEF1.jpg',
  'kDEF.jpg',
  'ksuelta.png',
  'lootbox2.png',
  'lootbox3.png',
  'lootbox5.png',
  'lootbox6.png',
  'lootbox7.png',
  'ssuelta.png',
  'vajiillaej1.png',
  'vajiillaej2.png',
  'vajiillaej3.png'
]

const openCarousel = () => {
  showCarousel.value = true
  requestAnimationFrame(() => {
    updateViewportWidth()
    initLoop()
    startAnimation()
  })
}

const trackImages = computed(() => {
  if (blenderImages.length === 0) return []
  return [...blenderImages, ...blenderImages, ...blenderImages]
})

const itemWidthPx = computed(() => {
  if (!viewportWidth.value) return 0
  return viewportWidth.value / 3
})

const setWrappedOffset = (newOffset: number) => {
  const singleSetWidth = blenderImages.length * itemWidthPx.value
  if (!singleSetWidth) {
    offsetPx.value = 0
    return
  }

  let wrapped = newOffset
  while (wrapped >= singleSetWidth * 2) wrapped -= singleSetWidth
  while (wrapped < singleSetWidth) wrapped += singleSetWidth
  offsetPx.value = wrapped
}

const initLoop = () => {
  if (!itemWidthPx.value || loopReady) return
  const singleSetWidth = blenderImages.length * itemWidthPx.value
  offsetPx.value = singleSetWidth
  loopReady = true
}

const updateViewportWidth = () => {
  const el = viewportRef.value
  if (!el) return

  const prevItemWidth = itemWidthPx.value || 1
  const prevVirtualIndex = offsetPx.value / prevItemWidth

  viewportWidth.value = el.clientWidth
  const nextItemWidth = itemWidthPx.value || 1
  offsetPx.value = prevVirtualIndex * nextItemWidth

  if (loopReady) {
    setWrappedOffset(offsetPx.value)
  }
}

const tick = (ts: number) => {
  if (!showCarousel.value) return

  if (!lastTs) lastTs = ts
  const dt = (ts - lastTs) / 1000
  lastTs = ts

  if (!isDragging.value) {
    setWrappedOffset(offsetPx.value + autoSpeedPxPerSec * dt)
  }

  animationFrameId = window.requestAnimationFrame(tick)
}

const startAnimation = () => {
  if (animationFrameId !== null) return
  lastTs = 0
  animationFrameId = window.requestAnimationFrame(tick)
}

const stopAnimation = () => {
  if (animationFrameId !== null) {
    window.cancelAnimationFrame(animationFrameId)
    animationFrameId = null
  }
}

const onPointerDown = (event: PointerEvent) => {
  if (!showCarousel.value || !viewportRef.value) return
  isDragging.value = true
  activePointerId = event.pointerId
  dragStartX = event.clientX
  dragStartOffset = offsetPx.value
  viewportRef.value.setPointerCapture(event.pointerId)
}

const onPointerMove = (event: PointerEvent) => {
  if (!isDragging.value || activePointerId !== event.pointerId) return
  const deltaX = event.clientX - dragStartX
  setWrappedOffset(dragStartOffset - deltaX)
}

const endDrag = (event?: PointerEvent) => {
  if (event && activePointerId !== event.pointerId) return
  isDragging.value = false
  if (viewportRef.value && activePointerId !== null) {
    if (viewportRef.value.hasPointerCapture(activePointerId)) {
      viewportRef.value.releasePointerCapture(activePointerId)
    }
  }
  activePointerId = null
}

onUnmounted(() => {
  stopAnimation()
  window.removeEventListener('resize', updateViewportWidth)
})

onMounted(() => {
  window.addEventListener('resize', updateViewportWidth)
})
</script>

<template>
  <div class="relative min-h-screen bg-black text-white flex flex-col">
    <RouterLink
      :to="{ name: 'projects' }"
      class="absolute right-4 top-4 z-30 inline-flex"
      aria-label="Volver a Projects"
    >
      <Undo2 class="h-7 w-7 text-white" />
    </RouterLink>
    <section class="w-full p-0 m-0">
      <RouterLink :to="{ name: 'projects' }" class="inline-block">
        <img
          src="/images/3dmodelingtitle-01.png"
          alt="3D Modeling"
          class="block h-auto w-[clamp(20rem,52vw,54rem)]"
        />
      </RouterLink>
    </section>

    <section v-if="!showCarousel" class="flex-1 flex items-center justify-center px-4">
      <div class="text-center text-white">
        <h1 class="font-['NeueHaasGrotText65'] text-[clamp(1.6rem,3.2vw,3rem)] leading-[1.1]">
          Hard surface modeling: Blender
        </h1>
        <button
          class="mt-12 px-4 py-2 text-[clamp(0.85rem,1.2vw,1rem)] uppercase tracking-[0.04em] font-['NeueHaasGrotText65'] transition-colors hover:bg-white/20"
          type="button"
          @click="openCarousel"
        >
          ¡Haz click­ para ver los proyectos!
        </button>
      </div>
    </section>

    <section v-else class="flex-1 flex items-center justify-center px-0 py-6">
      <div class="w-full">
        <div
          ref="viewportRef"
          class="relative w-full overflow-hidden cursor-grab active:cursor-grabbing select-none touch-none"
          @pointerdown="onPointerDown"
          @pointermove="onPointerMove"
          @pointerup="endDrag"
          @pointercancel="endDrag"
        >
          <div
            class="flex"
            :style="{ transform: `translate3d(-${offsetPx}px, 0, 0)` }"
          >
            <div
              v-for="(image, index) in trackImages"
              :key="`${image}-${index}`"
              class="shrink-0"
              :style="{ width: `${itemWidthPx}px` }"
            >
              <div class="relative aspect-[4/3] w-full overflow-hidden bg-black">
                <img
                  :src="`/images/blender/${image}`"
                  :alt="`Blender render ${index + 1}`"
                  class="block h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <footer class="bg-black px-3 py-5 text-white sm:px-4">
      <div class="flex w-full flex-col gap-6 project-small-text">
        <div class="flex items-start justify-between gap-4">
          <p>TeoMolinero. Design studio</p>
          <p>all rights reserved</p>
        </div>
        <div class="flex items-end justify-between gap-4">
          <p>Valencia, Spain</p>
          <p>2026</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
@font-face {
  font-family: 'NeueHaasGrotText65';
  src: url('/fonts/neuehaasgrottext-65medium-trial.otf') format('opentype');
  font-display: swap;
}

.project-small-text {
  font-family: 'NeueHaasGrotText65', sans-serif;
}

</style>
