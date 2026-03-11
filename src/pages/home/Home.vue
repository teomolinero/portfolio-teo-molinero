<script lang="ts" setup>
import { Button } from '@/components/ui/button'
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template  >
    <div class="home-page bg-[#749659] h-screen text-white text-center w-screen flex flex-col justify-center items-center gap-8 fixed overflow-hidden">
        <div class="image-stack z-10">
            <img src="/images/home/BrandingTM-06.png" alt="Branding TM 06" class="home-image" />
            <img src="/images/home/BrandingTM-07.png" alt="Branding TM 07" class="home-image" />
        </div>
        <div class="z-10 p-8 flex items-center gap-12">
            <Button variant="ghost" size="sm" @click="router.push('/about')">About</Button>
            <Button variant="ghost" size="sm" @click="router.push('/contact')">Contact</Button>
            <Button variant="ghost" size="sm" @click="router.push('/projects')">Projects</Button>
        </div>
  </div>
</template>

<style scoped>
.home-page {
  inset: 0;
}

.image-stack {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  width: 100%;
  padding: 0 1rem;
}

.home-image {
  width: clamp(220px, 65vw, 760px);
  max-width: 100%;
  height: auto;
  display: block;
}
</style>
