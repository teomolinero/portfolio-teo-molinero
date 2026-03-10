<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, type Ref } from 'vue'
import { Undo2 } from 'lucide-vue-next';
import { useRoute } from 'vue-router'

type GalleryImage = { src: string; alt: string }
type GalleryRow = { height: number; items: (GalleryImage & { width: number })[] }

const iraImages: GalleryImage[] = [
   { src: '/images/ira/presentacioncartel.jpg', alt: 'Conqueridor presentacion cartel' },
  { src: '/images/ira/cartelespegaos.jpg', alt: 'Conqueridor carteles pegados' },
  { src: '/images/ira/mockupbuilding.jpg', alt: 'Conqueridor mockup building' },
  { src: '/images/ira/mockuptodo.jpg', alt: 'Conqueridor mockup todo' },
  { src: '/images/ira/mupiparis.jpg', alt: 'Conqueridor mupi paris' },
  { src: '/images/ira/todos.jpg', alt: 'Conqueridor todos' },
  { src: '/images/ira/irafav.jpg', alt: 'IRA identidad favorita' },
  { src: '/images/ira/calaverared.jpg', alt: 'IRA calavera roja' },
  { src: '/images/ira/calaverawhite.jpg', alt: 'IRA calavera blanca' },
  { src: '/images/ira/granadared.jpg', alt: 'IRA granada roja' },
  { src: '/images/ira/granadawhite.jpg', alt: 'IRA granada blanca' },
  { src: '/images/ira/gusanodef.jpg', alt: 'IRA gusano' },
  { src: '/images/ira/clavosred.jpg', alt: 'IRA clavos rojos' },
  { src: '/images/ira/clavoswhite.jpg', alt: 'IRA clavos blancos' },
  { src: '/images/ira/costilla.jpg', alt: 'IRA costilla' },
  { src: '/images/ira/final.jpg', alt: 'IRA final' }
]

const crefadImages: GalleryImage[] = [
  { src: '/images/ira/crefaddef.jpg', alt: 'Crefad logo principal' },
  { src: '/images/ira/crefadblack.jpg', alt: 'Crefad negro' },
  { src: '/images/ira/crefadwhite.jpg', alt: 'Crefad blanco' },
  { src: '/images/ira/crefadblue.jpg', alt: 'Crefad azul' },
  { src: '/images/ira/crefaddarkblue.jpg', alt: 'Crefad azul oscuro' },
  { src: '/images/ira/crefadorange.jpg', alt: 'Crefad naranja' },
  { src: '/images/ira/crefadyellow.jpg', alt: 'Crefad amarillo' },
  { src: '/images/ira/crefadrep.jpg', alt: 'Crefad repeticion' },
  { src: '/images/ira/crefadgeometric.jpg', alt: 'Crefad geometrico' },
  { src: '/images/ira/crefadtexturewhite.jpg', alt: 'Crefad textura blanca' },
  { src: '/images/ira/crefadtexturegreen.jpg', alt: 'Crefad textura verde' },
  { src: '/images/ira/crefaddefblack.jpg', alt: 'Crefad logo negro' }
]

const conqueridorImages: GalleryImage[] = [
  { src: '/images/ira/almendralejo.jpg', alt: 'Conqueridor almendralejo' },
  { src: '/images/ira/almoradi.jpg', alt: 'Conqueridor almoradi' },
  { src: '/images/ira/costa.jpg', alt: 'Conqueridor costa' },
  { src: '/images/ira/paterna.jpg', alt: 'Conqueridor paterna' },
  { src: '/images/ira/flyeralmoradi.jpg', alt: 'Conqueridor flyer almoradi' },
  { src: '/images/ira/flyercosta.jpg', alt: 'Conqueridor flyer costa' },
  { src: '/images/ira/flyerpinto.jpg', alt: 'Conqueridor flyer pinto' },
  { src: '/images/ira/mintonette.jpg', alt: 'Conqueridor mintonette' }
]

const selectedImage = ref<GalleryImage | null>(null)
const route = useRoute()

const createGallery = (
  images: GalleryImage[],
  galleryRef: Ref<HTMLElement | null>,
  onImageResolved?: () => void
) => {
  const galleryWidth = ref(0)
  const imageRatios = ref(
    Object.fromEntries(images.map((item) => [item.src, 1.5]))
  )

  const itemsPerRow = computed(() => {
    if (galleryWidth.value >= 1400) return 4
    if (galleryWidth.value >= 900) return 3
    return 2
  })

  const galleryRows = computed<GalleryRow[]>(() => {
    if (!galleryWidth.value) return []

    const rows: GalleryRow[] = []
    for (let i = 0; i < images.length; i += itemsPerRow.value) {
      const chunk = images.slice(i, i + itemsPerRow.value)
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
    images.forEach((item) => {
      const img = new Image()
      img.src = item.src
      const handleResolve = () => {
        if (img.naturalWidth && img.naturalHeight) {
          imageRatios.value[item.src] = img.naturalWidth / img.naturalHeight
        }
        if (onImageResolved) {
          onImageResolved()
        }
      }
      img.onload = handleResolve
      img.onerror = handleResolve
    })
  }

  return {
    galleryRows,
    updateGalleryWidth,
    preloadRatios
  }
}

const iraGalleryRef = ref<HTMLElement | null>(null)
const crefadGalleryRef = ref<HTMLElement | null>(null)
const conqueridorGalleryRef = ref<HTMLElement | null>(null)

const totalImages = iraImages.length + crefadImages.length + conqueridorImages.length
let resolvedImages = 0
let hashScrollDone = false

const onImageResolved = () => {
  resolvedImages += 1
  if (hashScrollDone) return
  if (resolvedImages >= totalImages) {
    hashScrollDone = true
    updateAllGalleries()
    window.requestAnimationFrame(() => {
      scrollToHash()
    })
  }
}

const iraGallery = createGallery(iraImages, iraGalleryRef, onImageResolved)
const crefadGallery = createGallery(crefadImages, crefadGalleryRef, onImageResolved)
const conqueridorGallery = createGallery(conqueridorImages, conqueridorGalleryRef, onImageResolved)

const iraGalleryRows = iraGallery.galleryRows
const crefadGalleryRows = crefadGallery.galleryRows
const conqueridorGalleryRows = conqueridorGallery.galleryRows

const openImagePopover = (item: GalleryImage) => {
  selectedImage.value = item
}

const closeImagePopover = () => {
  selectedImage.value = null
}

const updateAllGalleries = () => {
  iraGallery.updateGalleryWidth()
  crefadGallery.updateGalleryWidth()
  conqueridorGallery.updateGalleryWidth()
}

const scrollToHash = () => {
  const hash = route.hash
  if (!hash) return
  const target = document.querySelector(hash)
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

onMounted(() => {
  updateAllGalleries()
  iraGallery.preloadRatios()
  crefadGallery.preloadRatios()
  conqueridorGallery.preloadRatios()
  window.addEventListener('resize', updateAllGalleries)

  // Only scroll immediately when there is no hash.
  if (!route.hash) {
    window.requestAnimationFrame(() => {
      updateAllGalleries()
      scrollToHash()
    })
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateAllGalleries)
})
</script>

<template>
  <div class="min-h-screen bg-white text-white">
    <section class="relative flex justify-start bg-white p-0 m-0">
      <RouterLink
        :to="{ name: 'projects' }"
        class="absolute right-4 top-4 z-30 inline-flex"
        aria-label="Volver a Projects"
      >
        <Undo2 class="h-7 w-7 text-black" />
      </RouterLink>
      <RouterLink
        :to="{ name: 'projects' }"
        class="inline-block"
      >
        <img
          src="/images/Design.png"
          alt="Design"
          class="block h-auto w-[clamp(14rem,32vw,28rem)]"
        />
      </RouterLink>
    </section>

    <section id="ira" class="flex flex-col scroll-mt-24 bg-[#000000] px-6 py-12 sm:px-10">
      <img
        src="/images/ira/logoIra.png"
        alt="IRA"
        class="mx-auto h-auto w-[clamp(12rem,28vw,24rem)] object-contain"
      />
      <div
        ref="iraGalleryRef"
        class="mt-10 w-full max-w-full bg-white"
      >
        <div
          v-for="(row, rowIndex) in iraGalleryRows"
          :key="`ira-row-${rowIndex}`"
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

    <section id="crefad" class="flex flex-col scroll-mt-24 bg-gradient-to-b from-[#000000] to-[#182131] px-6 py-12 sm:px-10">
      <img
        src="/images/ira/logoCrefad.png"
        alt="Crefad"
        class="mx-auto h-auto w-[clamp(14rem,30vw,26rem)] object-contain"
      />
      <div
        ref="crefadGalleryRef"
        class="mt-10 w-full max-w-full bg-white"
      >
        <div
          v-for="(row, rowIndex) in crefadGalleryRows"
          :key="`crefad-row-${rowIndex}`"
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

    <section id="conqueridor" class="flex flex-col scroll-mt-24 bg-gradient-to-b from-[#182131] to-[#7a86c9] px-6 py-12 sm:px-10">
      <h1 class="conqueridor-title text-center text-[clamp(2.2rem,7vw,5.6rem)] leading-none text-white">
        Conqueridor
      </h1>
      <div
        ref="conqueridorGalleryRef"
        class="mt-10 w-full max-w-full bg-white"
      >
        <div
          v-for="(row, rowIndex) in conqueridorGalleryRows"
          :key="`conqueridor-row-${rowIndex}`"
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

.conqueridor-title {
  font-family: 'NeueHaasGrotText65', sans-serif;
}

.project-small-text {
  font-family: 'NeueHaasGrotText65', sans-serif;
}
</style>
