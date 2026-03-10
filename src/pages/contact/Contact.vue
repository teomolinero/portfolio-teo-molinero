<script setup lang="ts">
import { Undo2 } from 'lucide-vue-next';
</script>

<template>
    <div class="relative min-h-screen flex">
        <img
            src="/images/selfiereal.jpg"
            alt="Selfie"
            class="block h-screen w-auto"
        />
        <div class="relative flex-1 overflow-hidden">
            <img
                src="/images/selfiereal.jpg"
                alt="Selfie background"
                class="absolute inset-0 h-full w-full object-cover"
            />
            <div class="absolute inset-0 bg-black/70 backdrop-blur-md"></div>
        </div>
        <img
            src="/images/Contact.png"
            alt="Contact"
            class="absolute left-0 top-0 z-20 w-[320px] h-auto"
        />
        <RouterLink
            :to="{ name: 'home' }"
            class="absolute right-4 top-4 z-20 inline-flex"
            aria-label="Volver a Home"
        >
            <Undo2 class="h-7 w-7 text-white" />
        </RouterLink>
    </div>
</template>


<style scoped>

</style>
