
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { Undo2 } from 'lucide-vue-next';

const galleryRef = ref<HTMLElement | null>(null)
const galleryWidth = ref(0)
const selectedImage = ref<{ src: string; alt: string } | null>(null)

const galleryImages = [
  { src: '/images/mindtrip/PruebaFichas.png', alt: 'MindTrip prueba fichas' },
  { src: '/images/mindtrip/Render1.png', alt: 'MindTrip render 1' },
  { src: '/images/mindtrip/Render2.png', alt: 'MindTrip render 2' },
  { src: '/images/mindtrip/Render3.png', alt: 'MindTrip render 3' },
  { src: '/images/mindtrip/Render4.png', alt: 'MindTrip render 4' },
  { src: '/images/mindtrip/Render6.png', alt: 'MindTrip render 6' },
  { src: '/images/mindtrip/Render7.png', alt: 'MindTrip render 7' },
  { src: '/images/mindtrip/Render8.png', alt: 'MindTrip render 8' },
  { src: '/images/mindtrip/Render9.png', alt: 'MindTrip render 9' },
  { src: '/images/mindtrip/Render10.png', alt: 'MindTrip render 10' },
  { src: '/images/mindtrip/Render11.png', alt: 'MindTrip render 11' }
]

const imageRatios = ref(
  Object.fromEntries(galleryImages.map((item) => [item.src, 1.5]))
)

const itemsPerRow = computed(() => {
  if (galleryWidth.value >= 1400) return 4
  if (galleryWidth.value >= 900) return 3
  return 2
})

const galleryRows = computed(() => {
  if (!galleryWidth.value) return []

  const rows = []
  for (let i = 0; i < galleryImages.length; i += itemsPerRow.value) {
    const chunk = galleryImages.slice(i, i + itemsPerRow.value)
    const ratios = chunk.map((item) => imageRatios.value[item.src] || 1.5)
    const ratioSum = ratios.reduce((sum, ratio) => sum + ratio, 0)
    const rowHeight = galleryWidth.value / ratioSum

    rows.push({
      height: rowHeight,
      items: chunk.map((item, index) => {
        const ratio = ratios[index] ?? 1.5
        return {
          ...item,
          width: rowHeight * ratio
        }
      })
    })
  }

  return rows
})

const updateGalleryWidth = () => {
  if (!galleryRef.value) return
  galleryWidth.value = galleryRef.value.getBoundingClientRect().width
}

const preloadRatios = () => {
  galleryImages.forEach((item) => {
    const img = new Image()
    img.src = item.src
    img.onload = () => {
      if (img.naturalWidth && img.naturalHeight) {
        imageRatios.value[item.src] = img.naturalWidth / img.naturalHeight
      }
    }
  })
}

const openImagePopover = (item: { src: string; alt: string }) => {
  selectedImage.value = item
}

const closeImagePopover = () => {
  selectedImage.value = null
}

onMounted(() => {
  updateGalleryWidth()
  preloadRatios()
  window.addEventListener('resize', updateGalleryWidth)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateGalleryWidth)
})
</script>

<template>
  <div class="relative min-h-screen bg-white flex flex-col">
    <RouterLink
      :to="{ name: 'projects' }"
      class="absolute right-4 top-4 z-30 inline-flex"
      aria-label="Volver a Projects"
    >
      <Undo2 class="h-7 w-7 text-black" />
    </RouterLink>
    <RouterLink
      :to="{ name: 'projects' }"
      class="absolute left-0 top-0 z-20 block"
      @pointerdown.stop
    >
      <img
        src="/images/Mindtrip.png"
        alt="Mindtrip"
        class="mindtrip-logo block h-auto w-[clamp(12rem,22vw,22rem)]"
      />
    </RouterLink>

    <section class="w-full pt-[clamp(4.8rem,8vw,7.6rem)]">
      <div ref="galleryRef" class="w-full max-w-full">
        <div
          v-for="(row, rowIndex) in galleryRows"
          :key="`row-${rowIndex}`"
          class="flex w-full overflow-hidden"
          :style="{ height: `${row.height}px` }"
        >
          <div
            v-for="item in row.items"
            :key="item.src"
            class="group relative shrink-0 overflow-hidden cursor-zoom-in"
            :style="{ width: `${item.width}px` }"
            @click="openImagePopover(item)"
          >
            <img
              :src="item.src"
              :alt="item.alt"
              class="block h-full w-full"
            >
            <span
              class="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style="background: radial-gradient(circle at center, rgba(0, 0, 0, 0) 1%, rgba(0, 0, 0, 0.28) 100%);"
            ></span>
          </div>
        </div>
      </div>
    </section>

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
