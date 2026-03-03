<script lang="ts" setup>
import NavigatorPrimarius from '@/components/NavigatorPrimarius.vue'
import { scrollToSection } from '@/utils/scrollToSection'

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
            <h3 class="text-lg font-medium">Carrusel (futuro)</h3>

            <button class="mt-4 rounded-md bg-black/10 px-4 py-2 text-sm hover:bg-black/20">Ver más</button>
          </article>
          <article class="rounded-xl bg-black/5 p-5">
            <h3 class="text-lg font-medium">Descripción del proyecto transversal</h3>
          </article>
        </div>
      </section>

      <section id="design" class="rounded-2xl border border-black/10 bg-[#e4dfd6] p-8 text-left">
        <h2 class="text-2xl uppercase tracking-[0.2em] text-slate-700">Design</h2>
        <div class="mt-5 grid gap-5 lg:grid-cols-3">
          <article class="rounded-xl bg-black/5 p-5">
            <h3 class="text-lg font-medium">IRA</h3>
            <div class="mt-3 flex flex-wrap gap-2">
              <button class="rounded-md bg-black/10 px-3 py-2 text-sm hover:bg-black/20">Ver más</button>
            </div>
          </article>
          <article class="rounded-xl bg-black/5 p-5">
            <h3 class="text-lg font-medium">CREFAD</h3>
            <div class="mt-3 flex flex-wrap gap-2">
              <button class="rounded-md bg-black/10 px-3 py-2 text-sm hover:bg-black/20">Ver más</button>
            </div>
          </article>
          <article class="rounded-xl bg-black/5 p-5">
            <h3 class="text-lg font-medium">CONQUERIDOR</h3>
            <div class="mt-3 flex flex-wrap gap-2">
              <button class="rounded-md bg-black/10 px-3 py-2 text-sm hover:bg-black/20">Ver más</button>
            </div>
          </article>
        </div>
      </section>

      <section id="illustrations" class="rounded-2xl border border-black/10 bg-[#d9d5cd] p-8 text-left">
        <h2 class="text-2xl uppercase tracking-[0.2em] text-slate-700">Illustrations</h2>
        <div class="mt-5 grid gap-5 md:grid-cols-[1.2fr_1fr]">
          <article class="rounded-xl bg-black/5 p-5">
            <h3 class="text-lg font-medium">Mural de ilustraciones</h3>
            <p class="mt-2 text-slate-600">Aqui pondré las ilustraciones en un fade in fade out</p>
          </article>
        </div>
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
