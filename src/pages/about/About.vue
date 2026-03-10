<script setup lang="ts">

import { Undo2 } from 'lucide-vue-next';

</script>

<template>
    <div>
        <section class="relative min-h-screen bg-[url('/images/aboutimagenresize.jpg')] bg-cover bg-center bg-no-repeat">
            <RouterLink
                :to="{ name: 'home' }"
                class="absolute top-0 left-0 z-10 inline-flex"
                aria-label="Ir a Home"
            >
                <img class="w-[144px] h-auto block" src="/images/AboutWhite-02.png" alt="About" />
            </RouterLink>
            <RouterLink
                :to="{ name: 'home' }"
                class="absolute right-4 top-4 z-20 inline-flex"
                aria-label="Volver a Home"
            >
                <Undo2 class="h-7 w-7 text-white" />
            </RouterLink>
            <img class="absolute bottom-0 right-0 w-[360px] sm:w-[440px] md:w-[520px] h-auto block z-10" src="/images/AboutWhite-01.png" alt="Branding" />
        </section>
        <img class="block w-full h-auto" src="/images/MaquetacionAbout150ppp-01.png" alt="Maquetacion About" />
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
    font-family: 'NeueHaasGrotText65';
    src: url('/fonts/neuehaasgrottext-65medium-trial.otf') format('opentype');
    font-display: swap;
}

.project-small-text {
    font-family: 'NeueHaasGrotText65', sans-serif;
}
</style>
