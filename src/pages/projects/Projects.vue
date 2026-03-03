<script lang="ts" setup>
import Carousel from '@/components/Carousel.vue';
import NavigatorPrimarius from '@/components/NavigatorPrimarius.vue'
import { scrollToSection } from '@/utils/scrollToSection'

const photos = [ "bandera", "mockup1", "mockup2", "triptico", "triptico2"]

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
    label: 'MindTrip',
    href: '#mindtrip',
    onClick: () => scrollToSection('#mindtrip'),
  },
  {
    label: 'Photos',
    href: '#photos',
    onClick: () => scrollToSection('#photos'),
  },
]
</script>

<template>
  <div class="min-h-screen bg-[#f5f1e8] text-slate-800">
    <NavigatorPrimarius :items="menuItems" home-route="/" />

    <main class="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 pb-16 pt-24 sm:px-6">
      <section class="relative w-fit max-w-full overflow-hidden rounded-2xl border border-black/10 shadow-[0_8px_26px_rgba(0,0,0,0.18)]">
        <img
          src="/images/ira/mockupbuilding.jpg"
          alt="Mockup Building"
          class="h-auto w-auto max-w-full"
        />
        <div class="absolute inset-0 bg-black/25"></div>
        <div class="absolute bottom-0 left-0 w-full p-6 text-left sm:p-8">
          <p class="text-5xl uppercase tracking-[0.2em] text-slate-100">Proyectos</p>
        </div>
      </section>

      <section id="conecta" class="rounded-2xl border border-black/10 bg-[#eee9df] p-8 text-left">
        <h2 class="text-2xl uppercase tracking-[0.2em] text-slate-700">Conecta</h2>
        <div class="mt-5 grid gap-5 md:grid-cols-2">
          <article class="rounded-xl bg-black/5 p-5">
            <div class="relative">
              <Carousel
                :photos="photos"
                basePath="/images/conecta"
                :autoPlayDelay="2000"
              />
              
            </div>
          </article>
          <article class="relative rounded-xl bg-[#6c9c817a] p-5">
            <h3 class="text-lg  font-medium">Conectar Generaciones 2026</h3>
            <p class="text-md pb-14 font-light">Proyecto transversal realizado en grupo con el objetivo de generar una campaña publicitaria de carácter intergeneracional. Conectar generaciones a través de emociones busca visibilizar aquello que nos une, combatiendo la errónea creencia de que la edad es una barrera infranqueable.
            <span>Síguenos en Instagram para más contenido: @conectar_2026</span></p>
            <button class="absolute bottom-4 right-4 z-10 rounded-md border border-black/15 bg-[#f5f1e8]/90 px-4 py-2 text-sm text-slate-800 backdrop-blur transition-colors hover:bg-[#f5f1e8]">
              Ver más
            </button>
          </article>
        </div>
      </section>

      <section id="design" class="rounded-2xl border border-black/10 bg-[#e4dfd6] p-8 text-left">
        <h2 class="text-2xl uppercase tracking-[0.2em] text-slate-700">Design</h2>
        <div class="mt-5 grid gap-5 lg:grid-cols-3">
          <article class="group relative aspect-[4/5] overflow-hidden rounded-xl border border-black/10 bg-[url('/images/ira/gusanodef.jpg')] bg-cover bg-center">
            <div class="absolute inset-x-0 bottom-0 z-10 h-full origin-bottom scale-y-0 border-t border-white/20 bg-white/10 backdrop-blur-2xl transition-transform duration-500 ease-out group-hover:scale-y-100"></div>
            <div class="pointer-events-none absolute inset-0 z-20 flex items-center justify-center p-6 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100">
              <img src="/images/ira/logoIra.png" alt="Logo IRA" class="max-h-full w-full max-w-[78%] object-contain">
            </div>
          </article>
          <article class="group relative aspect-[4/5] overflow-hidden rounded-xl border border-black/10 bg-[url('/images/ira/crefaddefblack.jpg')] bg-cover bg-center">
            <div class="absolute inset-x-0 bottom-0 z-10 h-full origin-bottom scale-y-0 border-t border-white/20 bg-white/10 backdrop-blur-2xl transition-transform duration-500 ease-out group-hover:scale-y-100"></div>
            <div class="pointer-events-none absolute inset-0 z-20 flex items-center justify-center p-6 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100">
              <img src="/images/ira/logoCrefad.png" alt="Logo CREFAD" class="max-h-full w-full max-w-[78%] object-contain">
            </div>
          </article>
          <article class="group relative aspect-[4/5] overflow-hidden rounded-xl border border-black/10 bg-[url('/images/ira/mintonette.jpg')] bg-cover bg-center">
            <div class="absolute inset-x-0 bottom-0 z-10 h-full origin-bottom scale-y-0 border-t border-white/20 bg-white/10 backdrop-blur-2xl transition-transform duration-500 ease-out group-hover:scale-y-100"></div>
            <div class="pointer-events-none absolute inset-0 z-20 flex items-center justify-center p-6 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100">
              <img src="/images/ira/logoConque.png" alt="Logo CONQUERIDOR" class="max-h-1/2 w-1/2 max-w-[78%] object-contain">
            </div>
          </article>
          
        </div>
        
      </section>

      <section id="illustrations" class="rounded-2xl border border-black/10 bg-[#d9d5cd] p-8 text-left">
        <h2 class="text-2xl uppercase tracking-[0.2em] text-slate-700">Illustrations</h2>
        <article class="relative mt-5 overflow-hidden rounded-xl border border-black/10 bg-white/10 backdrop-blur-2xl">
          <div class="grid min-h-[20rem] grid-cols-1 md:grid-cols-5">
            <div class="relative z-20 flex flex-col justify-center p-6 sm:p-8 md:col-span-2">
              <h3 class="text-lg font-medium text-slate-800">Ilustraciones </h3>
              <p class="mt-2 max-w-prose text-slate-700">
                Prácticas individuales.
              </p>
            </div>
            <div class="relative h-80 bg-[#4f5f4f] md:col-span-3 md:h-full">
              <img
                src="/images/illustration/bosque.jpeg"
                alt="Ilustración Bosque"
                class="h-full w-full object-contain object-center p-2"
              />
              <div class="absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-[#5d6f59] via-[#5d6f59]/45 to-transparent md:w-44"></div>
            </div>
          </div>
        </article>
      </section>

      <section id="mindtrip" class="rounded-2xl border border-black/10 bg-[#cfcbc4] p-8 text-left">
        <h2 class="text-2xl uppercase tracking-[0.2em] text-slate-700">MindTrip</h2>
        <div class="mt-5 grid gap-5 md:grid-cols-2">
          <article class="rounded-xl bg-black/5 p-5">
            <h3 class="text-lg uppercase tracking-[0.2em] text-slate-700">Desarrollo idea</h3>
          </article>
          <article class="rounded-xl bg-black/5 p-5">
            <h3 class="text-lg uppercase tracking-[0.2em] text-slate-700">Mockups</h3>
          </article>
        </div>
      </section>

      <section id="photos" class="rounded-2xl border border-black/10 bg-[#c5c2bc] p-8 text-left">
        <h2 class="text-2xl uppercase tracking-[0.2em] text-slate-700">Photos</h2>
        <div class="mt-5 grid gap-5 md:grid-cols-3">
          <article class="rounded-xl bg-black/5 p-5">
            <p class="text-slate-700">Bloque foto 1 (carrusel de tres imágenes)</p>
          </article>
          <article class="rounded-xl bg-black/5 p-5">
            <p class="text-slate-700">Bloque foto 2</p>
          </article>
          <article class="rounded-xl bg-black/5 p-5">
            <p class="text-slate-700">Bloque foto 3</p>
          </article>
        </div>
      </section>
    </main>
  </div>
</template>
