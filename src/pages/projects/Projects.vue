<script lang="ts" setup>
import Carousel from '@/components/Carousel.vue';
import NavigatorPrimarius from '@/components/NavigatorPrimarius.vue'
import { scrollToSection } from '@/utils/scrollToSection'
import { onMounted, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'

const photos = [ "bandera", "mockup1", "mockup2", "triptico", "triptico2"]
const mindtripPhotos = [
  'PruebaFichas.png',
  'Render1.png',
  'Render2.png',
  'Render3.png',
  'Render4.png',
  'Render6.png',
  'Render7.png',
  'Render8.png',
  'Render9.png',
  'Render10.png',
  
]
const mindtripIndex = ref(0)
let mindtripInterval: number | null = null
const router = useRouter()

const goToProject = (routeName: 'projects-conecta' | 'projects-ira' | 'projects-illustration' | 'projects-mindtrip' | 'projects-blender') => {
  router.push({ name: routeName })
}

const menuItems = [
  {
    label: 'Projects',
    href: '#',
    onClick: () => scrollToSection('#'),
  },
  {
    label: 'Conecta',
    href: '#conecta',
    onClick: () => scrollToSection('#conecta'),
  },
  {
    label: 'Design',
    href: '#design',
    onClick: () => scrollToSection('#design'),
  },
  {
    label: 'Illustrations',
    href: '#illustrations',
    onClick: () => scrollToSection('#illustrations'),
  },
  {
    label: '3D Modeling',
    href: '#modeling3d',
    onClick: () => scrollToSection('#modeling3d'),
  },
  {
    label: 'Mindtrip',
    href: '#mindtrip',
    onClick: () => scrollToSection('#mindtrip'),
  },
  {
    label: 'Photos',
    href: '#photos',
    onClick: () => scrollToSection('#photos'),
  },
]

onMounted(() => {
  mindtripInterval = window.setInterval(() => {
    mindtripIndex.value = (mindtripIndex.value + 1) % mindtripPhotos.length
  }, 2600)
})

onUnmounted(() => {
  if (mindtripInterval !== null) {
    window.clearInterval(mindtripInterval)
  }
})
</script>

<template>
  <div class="min-h-screen bg-white text-slate-800">
    <NavigatorPrimarius :items="menuItems" home-route="/" nav-class="projects-menu-font" />

    <main class="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 pb-16 pt-24 sm:px-6">
      <section class="relative w-fit max-w-full overflow-hidden rounded-2xl border border-black/10 shadow-[0_8px_26px_rgba(0,0,0,0.18)]">
        <img
          src="/images/ira/mockuptodo.jpg"
          alt="Mockup Building"
          class="h-auto w-auto max-w-full"
        />
        <div class="absolute inset-0 bg-black/25"></div>
        <div class="absolute bottom-0 left-0 w-full p-6 text-left sm:p-8">
          <img
            src="/images/home/Proyectos-07.png"
            alt="Proyectos"
            class="h-auto w-[clamp(11rem,32vw,22rem)]"
          />
        </div>
      </section>

      <section id="conecta" class="rounded-2xl  bg-white p-8 text-left">
        <h2 class="section-title text-2xl text-slate-700">Conecta Generaciones 2026</h2>
        <div class="mt-5 grid gap-5 md:grid-cols-2">
          <article
            class="cursor-pointer rounded-xl bg-black/5 p-5"
            role="button"
            tabindex="0"
            @click="goToProject('projects-conecta')"
            @keydown.enter.prevent="goToProject('projects-conecta')"
          >
            <div class="relative">
              <Carousel
                :photos="photos"
                basePath="/images/conecta"
                :autoPlayDelay="2000"
              />
              
            </div>
          </article>
          <article class="relative rounded-xl bg-black/[0.04] p-5">
            
            <p class="project-small-text text-md pb-14 font-light">Proyecto transversal realizado en grupo con el objetivo de generar una campaña publicitaria de carácter intergeneracional. Conectar generaciones a través de emociones busca visibilizar aquello que nos une, combatiendo la errónea creencia de que la edad es una barrera infranqueable.
            <span>Síguenos en Instagram para más contenido: @conectar_2026</span></p>
            <button
              class="project-small-text absolute bottom-4 right-4 z-10 rounded-md border border-black/15 bg-[#f5f1e8]/90 px-4 py-2 text-sm text-slate-800 backdrop-blur transition-colors hover:bg-[#f5f1e8]"
              @click="goToProject('projects-conecta')"
            >
              Ver más
            </button>
          </article>
        </div>
      </section>

      <section id="design" class="rounded-2xl  bg-white p-8 text-left">
        <h2 class="section-title text-2xl text-slate-700">Design</h2>
        <div class="mt-5 grid gap-5 lg:grid-cols-3">
          <article
            class="group relative aspect-[4/5] cursor-pointer overflow-hidden rounded-xl border border-black/10 bg-[url('/images/ira/gusanodef.jpg')] bg-cover bg-center"
            role="button"
            tabindex="0"
            @click="goToProject('projects-ira')"
            @keydown.enter.prevent="goToProject('projects-ira')"
          >
            <div class="absolute inset-x-0 bottom-0 z-10 h-full origin-bottom scale-y-0 border-t border-white/20 bg-white/10 backdrop-blur-2xl transition-transform duration-500 ease-out group-hover:scale-y-100"></div>
            <div class="pointer-events-none absolute inset-0 z-20 flex items-center justify-center p-6 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100">
              <img src="/images/ira/logoIra.png" alt="Logo IRA" class="max-h-full w-full max-w-[78%] object-contain">
            </div>
          </article>
          <article
            class="group relative aspect-[4/5] cursor-pointer overflow-hidden rounded-xl border border-black/10 bg-[url('/images/ira/crefaddefblack.jpg')] bg-cover bg-center"
            role="button"
            tabindex="0"
            @click="goToProject('projects-ira')"
            @keydown.enter.prevent="goToProject('projects-ira')"
          >
            <div class="absolute inset-x-0 bottom-0 z-10 h-full origin-bottom scale-y-0 border-t border-white/20 bg-white/10 backdrop-blur-2xl transition-transform duration-500 ease-out group-hover:scale-y-100"></div>
            <div class="pointer-events-none absolute inset-0 z-20 flex items-center justify-center p-6 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100">
              <img src="/images/ira/logoCrefad.png" alt="Logo CREFAD" class="max-h-full w-full max-w-[78%] object-contain">
            </div>
          </article>
          <article
            class="group relative aspect-[4/5] cursor-pointer overflow-hidden rounded-xl border border-black/10 bg-[url('/images/ira/mintonette.jpg')] bg-cover bg-center"
            role="button"
            tabindex="0"
            @click="goToProject('projects-ira')"
            @keydown.enter.prevent="goToProject('projects-ira')"
          >
            <div class="absolute inset-x-0 bottom-0 z-10 h-full origin-bottom scale-y-0 border-t border-white/20 bg-white/10 backdrop-blur-2xl transition-transform duration-500 ease-out group-hover:scale-y-100"></div>
            <div class="pointer-events-none absolute inset-0 z-20 flex items-center justify-center p-6 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100">
              <img src="/images/ira/logoConque.png" alt="Logo CONQUERIDOR" class="max-h-1/2 w-1/2 max-w-[78%] object-contain">
            </div>
          </article>
          
        </div>
        
      </section>

      <section id="illustrations" class="rounded-2xl  bg-white p-8 text-left">
        <h2 class="section-title text-2xl text-slate-700">Illustrations</h2>
        <article
          class="group relative mt-5 min-h-[20rem] cursor-pointer overflow-hidden rounded-xl border border-black/10 bg-[url('/images/illustration/locoverde.jpg')] bg-cover bg-center"
          role="button"
          tabindex="0"
          @click="goToProject('projects-illustration')"
          @keydown.enter.prevent="goToProject('projects-illustration')"
        >
          <div class="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-black/20"></div>
          <div class="pointer-events-none absolute inset-0 scale-125 opacity-0 transition-all duration-500 ease-out group-hover:scale-100 group-hover:opacity-100 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_32%,rgba(0,0,0,0.82)_100%)]"></div>
          <div class=" relative z-20 flex min-h-[20rem] items-start p-6 sm:p-8"
           
          >
            <div class="max-w-prose opacity-0 translate-y-2 transition-all duration-400 ease-out group-hover:translate-y-0 group-hover:opacity-100">
              
              <p class="project-small-text mt-2 max-w-prose text-slate-200">
                Prácticas individuales, realizadas con motivo de progresar en el ámbito de la ilustración digital, llevados a cabo con AdobePhotoshop.
       
              </p>
            </div>
          </div>
        </article>
      </section>

      <section id="modeling3d" class="rounded-2xl  bg-white p-8 text-left">
        <h2 class="section-title text-2xl text-slate-700">3D Modeling</h2>
        <article
          class="group relative mt-5 min-h-[20rem] cursor-pointer overflow-hidden rounded-xl border border-black/10 bg-[url('/images/blender/eseblack.png')] bg-cover bg-center"
          role="button"
          tabindex="0"
          @click="goToProject('projects-blender')"
          @keydown.enter.prevent="goToProject('projects-blender')"
        >
          <div class="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-black/20"></div>
          <div class="pointer-events-none absolute inset-0 scale-125 opacity-0 transition-all duration-500 ease-out group-hover:scale-100 group-hover:opacity-100 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_32%,rgba(0,0,0,0.82)_100%)]"></div>
          <div class="relative z-20 flex min-h-[20rem] items-start p-6 sm:p-8">
            <div class="max-w-prose opacity-0 translate-y-2 transition-all duration-400 ease-out group-hover:translate-y-0 group-hover:opacity-100">
              
              <p class="project-small-text mt-2 max-w-prose text-slate-200">
                Trabajos académicos relacionados con el desarrollo de habilidades en el ámbito del modelado 3D, principalmente mediante el uso de Blender como herramienta principal.
              </p>
            </div>
          </div>
        </article>
      </section>

      <section id="mindtrip" class="rounded-2xl  bg-white p-8 text-left">
        <h2 class="section-title text-2xl text-slate-700">MindTrip</h2>
        <div class="mt-5 grid gap-5 md:grid-cols-4">
          <article class="h-full rounded-xl bg-black/5 p-5">
            <p class="project-small-text mt-2 max-w-prose ">Proyecto transversal de carácter académico. Consiste en la realización de un juego de mesa enfocado en la expresión de emociones, el crecimiento personal y la concienciación acerca de la salud mental.</p>
          </article>
          <article
            class="relative w-full cursor-pointer overflow-hidden rounded-xl md:col-span-3"
            role="button"
            tabindex="0"
            @click="goToProject('projects-mindtrip')"
            @keydown.enter.prevent="goToProject('projects-mindtrip')"
          >
            <Transition name="mindtrip-fade" mode="out-in">
              <div
                :key="mindtripPhotos[mindtripIndex]"
                class="relative aspect-[16/9] w-full"
              >
                <img
                  :src="`/images/mindtrip/${mindtripPhotos[mindtripIndex]}`"
                  :alt="`MindTrip ${mindtripIndex + 1}`"
                  class="h-full w-full object-contain"
                />
                <div class="mindtrip-fade-tint pointer-events-none absolute inset-0"></div>
              </div>
            </Transition>
          </article>
        </div>
      </section>

      <section id="photos" class="rounded-2xl  bg-white p-8 text-left">
        <h2 class="section-title text-2xl text-slate-700">Photos</h2>
        <div class="mt-5 grid gap-5 md:grid-cols-3">
          <article class="rounded-xl bg-black/5 p-5">
            <p class="project-small-text text-slate-700">Bloque foto 1 (carrusel de tres imágenes)</p>
          </article>
          <article class="rounded-xl bg-black/5 p-5">
            <p class="project-small-text text-slate-700">Bloque foto 2</p>
          </article>
          <article class="rounded-xl bg-black/5 p-5">
            <p class="project-small-text text-slate-700">Bloque foto 3</p>
          </article>
        </div>
      </section>
    </main>

    <footer class="mt-6 bg-black px-3 py-5 text-white sm:px-4">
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
  font-family: 'NeueHaasDisplayMedium';
  src: url('/fonts/NeueHaasDisplayMediu.ttf') format('truetype');
  font-display: swap;
}

@font-face {
  font-family: 'NeueHaasGrotText65';
  src: url('/fonts/neuehaasgrottext-65medium-trial.otf') format('opentype');
  font-display: swap;
}

@font-face {
  font-family: 'ExposureDisplay';
  src: url('/fonts/ExposureTrial[-30].otf') format('opentype');
  font-display: swap;
}

@font-face {
  font-family: 'ExposureItalic';
  src: url('/fonts/ExposureItalicTrial[-50].otf') format('opentype');
  font-display: swap;
}

.projects-title {
  font-family: 'ExposureDisplay', serif;
}

.section-title {
  font-family: 'NeueHaasDisplayMedium', sans-serif;
}

.project-subtitle {
  font-family: 'ExposureItalic', serif;
}

.project-small-text {
  font-family: 'NeueHaasGrotText65', sans-serif;
}

:deep(.projects-menu-font) {
  font-family: 'NeueHaasDisplayMedium', sans-serif;
}

.mindtrip-fade-enter-active,
.mindtrip-fade-leave-active {
  transition: opacity 0.75s ease;
}

.mindtrip-fade-enter-from,
.mindtrip-fade-leave-to {
  opacity: 0;
}

.mindtrip-fade-tint {
  opacity: 0;
  background: #ffffff;
  transition: opacity 0.75s ease;
}

.mindtrip-fade-enter-active .mindtrip-fade-tint,
.mindtrip-fade-leave-active .mindtrip-fade-tint {
  opacity: 1;
}
</style>
