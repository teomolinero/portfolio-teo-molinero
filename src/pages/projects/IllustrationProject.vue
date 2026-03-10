<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'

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
  { left: 60, top: 60, width: 980, height: 650 },
  { left: 1080, top: 60, width: 860, height: 590 },
  { left: 1980, top: 60, width: 940, height: 680 },
  { left: 60, top: 740, width: 900, height: 700 },
  { left: 1000, top: 740, width: 980, height: 640 },
  { left: 2020, top: 740, width: 900, height: 620 },
  { left: 1120, top: 1470, width: 1100, height: 720 }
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
  if (!isDragging.value || pointerId !== event.pointerId) return
  const dx = event.clientX - dragStartX
  const dy = event.clientY - dragStartY

  targetOffsetX.value = clamp(dragStartOffsetX - dx, 0, maxOffsetX.value)
  targetOffsetY.value = clamp(dragStartOffsetY - dy, 0, maxOffsetY.value)
}

const endPointerDrag = (event: PointerEvent) => {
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
      class="home-link absolute left-0 top-0 z-20"
      @pointerdown.stop
    >
      home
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
          class="map-tile absolute cursor-zoom-in"
          :style="{
            left: `${tile.left}px`,
            top: `${tile.top}px`,
            width: `${tile.width}px`,
            height: `${tile.height}px`
          }"
          @pointerdown.stop
          @click.stop="openImagePopover(tile)"
        >
          <img :src="tile.src" :alt="tile.alt" class="block h-full w-full object-contain" />
        </article>
      </div>
    </div>

    <div
      v-if="selectedImage"
      class="fixed inset-0 z-40 flex items-center justify-center bg-black/70 px-4 py-4"
      @click="closeImagePopover"
    >
      <img
        :src="selectedImage.src"
        :alt="selectedImage.alt"
        class="max-h-[80vh] max-w-[80vw] object-contain"
      >
    </div>

    <main class="relative z-10 flex-1 flex items-end justify-start p-0 m-0">
      <img
        src="/images/ILLUSTRATION-01.png"
        alt="Illustration"
        class="block h-auto w-[clamp(20rem,52vw,56rem)]"
      />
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

.home-link {
  font-family: 'NeueHaasGrotText65', sans-serif;
  font-size: clamp(1rem, 1.1vw, 1.3rem);
  line-height: 1;
  padding: 0.45rem 0.6rem;
  text-transform: lowercase;
}

.map-surface {
  filter: none;
}

.map-tile {
  overflow: visible;
  border: none;
  box-shadow: none;
  background: none;
}
</style>
