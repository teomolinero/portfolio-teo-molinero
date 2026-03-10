<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { Undo2 } from 'lucide-vue-next';

const galleryRef = ref(null)
const galleryWidth = ref(0)
const selectedImage = ref(null)

const galleryImages = [
  { src: '/images/conecta/amar.jpg', alt: 'Conecta mural amar' },
  { src: '/images/conecta/bandera.jpg', alt: 'Conecta mural bandera' },
  { src: '/images/conecta/conecta.jpg', alt: 'Conecta mural conecta' },
  { src: '/images/conecta/mockup1.jpg', alt: 'Conecta mural mockup uno' },
  { src: '/images/conecta/mockup2.jpg', alt: 'Conecta mural mockup dos' },
  { src: '/images/conecta/mupi.png', alt: 'Conecta mural mupi' },
  { src: '/images/conecta/reir.jpg', alt: 'Conecta mural reir' },
  { src: '/images/conecta/romania.jpg', alt: 'Conecta mural romania' },
  { src: '/images/conecta/triptico.jpg', alt: 'Conecta mural triptico' },
  { src: '/images/conecta/triptico2.jpg', alt: 'Conecta mural triptico dos' },
  { src: '/images/conecta/unir.jpg', alt: 'Conecta mural unir' }
]

const imageRatios = ref(
  Object.fromEntries(galleryImages.map((item) => [item.src, 1.5]))
)

const itemsPerRow = computed(() => {
  if (galleryWidth.value >= 1200) return 4
  if (galleryWidth.value >= 800) return 3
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
      items: chunk.map((item, index) => ({
        ...item,
        width: rowHeight * ratios[index]
      }))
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

const openImagePopover = (item) => {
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
  <section class="relative bg-[#3fc661] p-0 m-0 overflow-hidden">
    <RouterLink
      :to="{ name: 'projects' }"
      class="absolute right-4 top-4 z-30 inline-flex"
      aria-label="Volver a Projects"
    >
      <Undo2 class="h-7 w-7 text-black" />
    </RouterLink>
    <RouterLink :to="{ name: 'projects' }" class="inline-block">
      <img
        src="/images/home/ConectaG-07.png"
        alt="Conecta"
        class="block h-auto w-[clamp(22rem,58vw,56rem)]"
      />
    </RouterLink>
  </section>

  <section class="bg-[#ffffff] py-0">
    <div class="flex w-full items-start">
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

      <aside class="conecta-copy w-[25vw] p-0 text-black">
        <p>
          Conecta generaciones a través de emociones es un proyecto académico en grupos realizado con la
          finalidad de visibilizar, mediante una campaña publicitaria intergeneracional, como aquellas cosas en
          común entre generaciones son más importantes e intrínsecas en el ser humano que aquellas que
          nos diferencian.
        </p>
        <p>
          Consta de tres apartados, el desarrollo de una identidad gráfica y visual, la realización de un
          cortometraje promocional de la campaña, y la implementación de los elementos del proyecto en unas
          redes sociales, con publicaciones, vídeos y actualizaciones cada cierto periodo de tiempo.
        </p>
        <p>Puedes encontrarnos en: @conectar_2026</p>
        <p>
          Participan: Gonzalo Moreno, Iker Marinas, Ángel Pizarro, María Marjaliza, Ángel David Santana
          Brutaru, Isabel García.
        </p>
      </aside>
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

  <footer class=" bg-black px-3 py-5 text-white sm:px-4">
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

.conecta-copy {
  font-family: 'NeueHaasDisplayRoman', sans-serif;
  font-size: clamp(0.98rem, 1.28vw, 1.52rem);
  line-height: 1.1;
}

.conecta-copy p {
  margin: 0;
  text-align: justify;
  text-justify: inter-word;
}

.conecta-copy p + p {
  margin-top: 0.28em;
}

.project-small-text {
  font-family: 'NeueHaasGrotText65', sans-serif;
}
</style>
