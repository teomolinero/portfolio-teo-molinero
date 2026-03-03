

<script setup lang="ts">

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'

import Autoplay from 'embla-carousel-autoplay'

interface Props {
  photos: string[]
  basePath: string
  autoPlayDelay?: number
  loop?: boolean
  dragFree?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  autoPlayDelay: 2500,
  loop: true,
  dragFree: true,
})
</script>

<template>
  <Carousel
    class="w-full overflow-hidden rounded-2xl border border-black/15 bg-[#e9e3d8] shadow-[0_8px_26px_rgba(0,0,0,0.16)]"
    :opts="{
      loop: props.loop,
      dragFree: props.dragFree,
    }"
    :plugins="[
      Autoplay({
        delay: props.autoPlayDelay,
      }),
    ]"
  >
    <CarouselContent class="-ml-0">
      <CarouselItem
        v-for="(photo, index) in props.photos"
        :key="index"
        class="pl-0"
      >
        <img
          :src="`${props.basePath}/${photo}.jpg`"
          :alt="`Imagen ${index + 1}`"
          class="block h-auto w-full object-cover"
        >
      </CarouselItem>
    </CarouselContent>
    <CarouselPrevious
      class="left-3 top-1/2 hidden h-7 w-7 -translate-y-1/2 rounded-full border-black/20 bg-[#f5f1e8]/90 text-slate-700 shadow-sm backdrop-blur md:flex [&_svg]:h-3.5 [&_svg]:w-3.5"
    />
    <CarouselNext
      class="right-3 top-1/2 hidden h-7 w-7 -translate-y-1/2 rounded-full border-black/20 bg-[#f5f1e8]/90 text-slate-700 shadow-sm backdrop-blur md:flex [&_svg]:h-3.5 [&_svg]:w-3.5"
    />
  </Carousel>
</template>
