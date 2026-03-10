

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
    class="w-full overflow-hidden rounded-none border border-black/15 bg-[#e9e3d8] shadow-[0_8px_26px_rgba(0,0,0,0.16)]"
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
  </Carousel>
</template>
