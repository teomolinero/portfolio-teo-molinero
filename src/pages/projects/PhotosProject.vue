<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { Undo2 } from 'lucide-vue-next';

const galleryRef = ref<HTMLElement | null>(null)
const galleryWidth = ref(0)
const selectedImage = ref<{ src: string; alt: string } | null>(null)

const galleryImages = [
  { src: '/images/photos/IMG_1931.jpeg', alt: 'Photo project image 1' },
  { src: '/images/photos/IMG_1946.jpeg', alt: 'Photo project image 2' },
  { src: '/images/photos/IMG_1980.jpeg', alt: 'Photo project image 3' },
  { src: '/images/photos/IMG_2038.jpeg', alt: 'Photo project image 4' },
  { src: '/images/photos/IMG_2326.jpeg', alt: 'Photo project image 5' },
  { src: '/images/photos/IMG_2412.jpeg', alt: 'Photo project image 6' },
  { src: '/images/photos/IMG_2578.jpeg', alt: 'Photo project image 7' },
  { src: '/images/photos/IMG_2585.jpeg', alt: 'Photo project image 8' },
  { src: '/images/photos/IMG_2749.jpeg', alt: 'Photo project image 9' },
  { src: '/images/photos/IMG_2782.jpeg', alt: 'Photo project image 10' },
  { src: '/images/photos/IMG_2899.jpeg', alt: 'Photo project image 11' },
  { src: '/images/photos/IMG_2916.jpeg', alt: 'Photo project image 12' },
  { src: '/images/photos/IMG_3606.jpeg', alt: 'Photo project image 13' },
  { src: '/images/photos/IMG_3770.jpeg', alt: 'Photo project image 14' },
  { src: '/images/photos/IMG_3859.jpeg', alt: 'Photo project image 15' },
  { src: '/images/photos/IMG_4099.jpeg', alt: 'Photo project image 16' },
  { src: '/images/photos/IMG_4384.jpeg', alt: 'Photo project image 17' },
  { src: '/images/photos/IMG_4530.jpeg', alt: 'Photo project image 18' },
  { src: '/images/photos/IMG_4673.jpeg', alt: 'Photo project image 19' },
  { src: '/images/photos/IMG_4885.jpeg', alt: 'Photo project image 20' },
  { src: '/images/photos/IMG_4935.jpeg', alt: 'Photo project image 21' },
  { src: '/images/photos/IMG_5056.jpeg', alt: 'Photo project image 22' },
  { src: '/images/photos/IMG_5357.jpeg', alt: 'Photo project image 23' },
  { src: '/images/photos/IMG_5542.jpeg', alt: 'Photo project image 24' },
  { src: '/images/photos/IMG_5568.jpeg', alt: 'Photo project image 25' },
  { src: '/images/photos/IMG_5597.jpeg', alt: 'Photo project image 26' },
  { src: '/images/photos/IMG_5779.jpeg', alt: 'Photo project image 27' },
  { src: '/images/photos/IMG_5816.jpeg', alt: 'Photo project image 28' },
  { src: '/images/photos/IMG_5955.jpeg', alt: 'Photo project image 29' },
  { src: '/images/photos/IMG_5957.jpeg', alt: 'Photo project image 30' },
  { src: '/images/photos/IMG_6105.jpeg', alt: 'Photo project image 31' },
  { src: '/images/photos/IMG_6305 (1).jpeg', alt: 'Photo project image 32' },
  { src: '/images/photos/IMG_6305.jpeg', alt: 'Photo project image 33' },
  { src: '/images/photos/IMG_6447.jpeg', alt: 'Photo project image 34' }
]

const imageRatios = ref(
  Object.fromEntries(galleryImages.map((item) => [item.src, 1.5]))
)

const itemsPerRow = computed(() => {
  if (galleryWidth.value >= 1200) return 3
  if (galleryWidth.value >= 800) return 2
  return 1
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
  <section class="relative flex justify-start overflow-hidden bg-white p-0 m-0">
    <RouterLink
      :to="{ name: 'projects' }"
      class="absolute right-4 top-4 z-30 inline-flex"
      aria-label="Volver a Projects"
    >
      <Undo2 class="h-7 w-7 text-black" />
    </RouterLink>
    <RouterLink :to="{ name: 'projects' }" class="z-20 inline-block">
      <img
        src="/images/Photos-01.png"
        alt="Photos"
        class="block h-auto w-[clamp(14rem,34vw,30rem)]"
      />
    </RouterLink>
  </section>

  <section class="bg-white py-0">
    <div class="flex w-full items-start">
      <aside class="photos-copy w-[25vw] p-0 text-black">
        <p>
          Fotografías realizadas en viajes, principalmente de paisajes y escenarios tanto naturales como urbanos, buscando capturar momentos concretos, principalmente centrados en la búsqueda de la luz, composiciones atractivas y motivos de interés, principalmente recogidas como afición. 
        </p>
        <p>
         La elaboración de las mismas denota espontaneidad, sensibilidad compositiva y captura de escenas impactantes y cotidianas por igual. 
        </p>
        <p>
          Con gran protagonismo de elementos arquitectónicos visibles, espacios inusuales y escenas propias de aquellos lugares que se visitan, principalmente del norte de Italia y de la zona central del archipiélago nipón. 
          Pueden observar desde los canales de Venecia a los asombrosos edificios de la metrópolis tokiota. 

        </p>
      </aside>

      <div ref="galleryRef" class="w-[75vw] max-w-full shrink-0 px-0">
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
</template>

<style scoped>
@font-face {
  font-family: 'NeueHaasDisplayRoman';
  src: url('/fonts/NeueHaasDisplayRoman.ttf') format('truetype');
  font-display: swap;
}

@font-face {
  font-family: 'NeueHaasGrotText65';
  src: url('/fonts/neuehaasgrottext-65medium-trial.otf') format('opentype');
  font-display: swap;
}

.photos-copy {
  font-family: 'NeueHaasDisplayRoman', sans-serif;
  font-size: clamp(0.98rem, 1.28vw, 1.52rem);
  line-height: 1.1;
}

.photos-copy p {
  margin: 0;
  text-align: justify;
  text-justify: inter-word;
}

.photos-copy p + p {
  margin-top: 0.28em;
}

.project-small-text {
  font-family: 'NeueHaasGrotText65', sans-serif;
}
</style>
