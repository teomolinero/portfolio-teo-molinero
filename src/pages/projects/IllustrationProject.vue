<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { Undo2 } from 'lucide-vue-next';

const viewportRef = ref<HTMLElement | null>(null)
const viewportWidth = ref(0)
const viewportHeight = ref(0)
const targetOffsetX = ref(0)
const targetOffsetY = ref(0)
const currentOffsetX = ref(0)
const currentOffsetY = ref(0)
const isDragging = ref(false)
const selectedImage = ref<{ src: string; alt: string } | null>(null)

let rafId: number | null = null
let pointerId: number | null = null
let dragStartX = 0
let dragStartY = 0
let dragStartOffsetX = 0
let dragStartOffsetY = 0

const illustrationImages = [
  'bosque.jpeg',
  'chalet.jpg',
  'jackfrost.JPG',
  'locoverde.jpg',
  'morgan1.jpg',
  'portal.jpeg',
  'yayoluz.png'
]

const tileLayout = [
  { left: 70, top: 110, width: 500, height: 666 },
  { left: 600, top: 55, width: 470, height: 666 },
  { left: 520, top: 790, width: 490, height: 666 },
  { left: 1100, top: 95, width: 471, height: 666 },
  { left: 2020, top: 790, width: 471, height: 666 },
  { left: 1605, top: 60, width: 500, height: 666 },
  { left: 1040, top: 790, width: 948, height: 666 }
]

const mapWidth = computed(() => Math.max(...tileLayout.map((tile) => tile.left + tile.width)) + 80)
const mapHeight = computed(() => Math.max(...tileLayout.map((tile) => tile.top + tile.height)) + 80)

const maxOffsetX = computed(() => Math.max(0, mapWidth.value - viewportWidth.value))
const maxOffsetY = computed(() => Math.max(0, mapHeight.value - viewportHeight.value))

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

const mapTiles = computed(() => {
  return illustrationImages.map((image, i) => {
    const slot = tileLayout[i % tileLayout.length] ?? { left: 0, top: 0, width: 0, height: 0 }
    const { left, top, width, height } = slot
    return {
      id: `${image}-${i}`,
      src: `/images/illustration/${image}`,
      alt: `Illustration ${i + 1}`,
      left,
      top,
      width,
      height
    }
  })
})

const openImagePopover = (tile: { src: string; alt: string }) => {
  const el = viewportRef.value
  if (el && pointerId !== null && el.hasPointerCapture(pointerId)) {
    el.releasePointerCapture(pointerId)
  }
  isDragging.value = false
  pointerId = null
  selectedImage.value = { src: tile.src, alt: tile.alt }
}

const closeImagePopover = () => {
  selectedImage.value = null
}

const updateViewport = () => {
  const el = viewportRef.value
  if (!el) return

  viewportWidth.value = el.clientWidth
  viewportHeight.value = el.clientHeight
  targetOffsetX.value = clamp(targetOffsetX.value, 0, maxOffsetX.value)
  targetOffsetY.value = clamp(targetOffsetY.value, 0, maxOffsetY.value)
  currentOffsetX.value = clamp(currentOffsetX.value, 0, maxOffsetX.value)
  currentOffsetY.value = clamp(currentOffsetY.value, 0, maxOffsetY.value)
}

const onMouseMove = (event: MouseEvent) => {
  if (selectedImage.value) return
  if (isDragging.value) return
  const el = viewportRef.value
  if (!el) return

  const rect = el.getBoundingClientRect()
  const relX = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1)
  const relY = Math.min(Math.max((event.clientY - rect.top) / rect.height, 0), 1)

  targetOffsetX.value = relX * maxOffsetX.value
  targetOffsetY.value = relY * maxOffsetY.value
}

const onPointerDown = (event: PointerEvent) => {
  if (selectedImage.value) return
  const el = viewportRef.value
  if (!el) return

  isDragging.value = true
  pointerId = event.pointerId
  dragStartX = event.clientX
  dragStartY = event.clientY
  dragStartOffsetX = targetOffsetX.value
  dragStartOffsetY = targetOffsetY.value
  el.setPointerCapture(event.pointerId)
}

const onPointerMove = (event: PointerEvent) => {
  if (selectedImage.value) return
  if (!isDragging.value || pointerId !== event.pointerId) return
  const dx = event.clientX - dragStartX
  const dy = event.clientY - dragStartY

  targetOffsetX.value = clamp(dragStartOffsetX - dx, 0, maxOffsetX.value)
  targetOffsetY.value = clamp(dragStartOffsetY - dy, 0, maxOffsetY.value)
}

const endPointerDrag = (event: PointerEvent) => {
  if (selectedImage.value) {
    isDragging.value = false
    pointerId = null
    return
  }
  const el = viewportRef.value
  if (!el || pointerId !== event.pointerId) return
  if (el.hasPointerCapture(event.pointerId)) {
    el.releasePointerCapture(event.pointerId)
  }
  isDragging.value = false
  pointerId = null
}

const animate = () => {
  currentOffsetX.value += (targetOffsetX.value - currentOffsetX.value) * 0.12
  currentOffsetY.value += (targetOffsetY.value - currentOffsetY.value) * 0.12
  rafId = window.requestAnimationFrame(animate)
}

onMounted(() => {
  updateViewport()
  window.addEventListener('resize', updateViewport)
  rafId = window.requestAnimationFrame(animate)
})

onUnmounted(() => {
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId)
  }
  window.removeEventListener('resize', updateViewport)
})
</script>

<template>
  <div
    ref="viewportRef"
    class="relative min-h-screen flex flex-col overflow-hidden bg-white text-slate-800"
    @mousemove="onMouseMove"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="endPointerDrag"
    @pointercancel="endPointerDrag"
  >
    <RouterLink
      :to="{ name: 'projects' }"
      class="absolute right-4 top-4 z-30 inline-flex"
      aria-label="Volver a Projects"
      @pointerdown.stop
    >
      <Undo2 class="h-7 w-7 text-black" />
    </RouterLink>
    <div
      class="absolute inset-0 z-0 overflow-hidden"
      :class="isDragging ? 'cursor-grabbing' : 'cursor-grab'"
    >
      <div
        class="map-surface absolute"
        :style="{
          width: `${mapWidth}px`,
          height: `${mapHeight}px`,
          transform: `translate3d(-${currentOffsetX}px, -${currentOffsetY}px, 0)`
        }"
      >
        <article
          v-for="tile in mapTiles"
          :key="tile.id"
          class="map-tile group absolute cursor-zoom-in"
          :style="{
            left: `${tile.left}px`,
            top: `${tile.top}px`,
            width: `${tile.width}px`,
            height: `${tile.height}px`
          }"
          @pointerdown.stop
          @click.stop="openImagePopover(tile)"
        >
          <img
            :src="tile.src"
            :alt="tile.alt"
            class="illustration-tile-image block h-full w-full object-contain"
          />
        </article>
      </div>
    </div>

    <div
      v-if="selectedImage"
      class="fixed inset-0 z-40 flex items-center justify-center bg-black/70 px-4 py-4"
      @pointerdown.stop
      @click.self="closeImagePopover"
    >
      <img
        :src="selectedImage.src"
        :alt="selectedImage.alt"
        class="max-h-[80vh] max-w-[80vw] object-contain"
        @click.stop="closeImagePopover"
      >
    </div>

    <main class="relative z-10 flex-1 pointer-events-none flex items-end justify-start p-0 m-0">
      <RouterLink
        :to="{ name: 'projects' }"
        class="pointer-events-auto block"
        @pointerdown.stop
      >
        <img
          src="/images/ILLUSTRATION-01.png"
          alt="Illustration"
          class="block h-auto w-[clamp(20rem,52vw,56rem)]"
        />
      </RouterLink>
    </main>

    <footer class="relative z-10 bg-black px-3 py-5 text-white sm:px-4">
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

.map-surface {
  filter: none;
}

.map-tile {
  position: absolute;
  overflow: hidden;
  border: none;
  box-shadow: none;
  background: none;
}

.illustration-tile-image {
  transition: filter 0.3s ease;
}

.group:hover .illustration-tile-image {
  filter:
    drop-shadow(0 0 12px rgba(255, 255, 255, 0.55))
    drop-shadow(0 0 28px rgba(255, 239, 184, 0.38));
}
</style>
