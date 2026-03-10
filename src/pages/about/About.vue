<script setup lang="ts">

</script>

<template>
    <div>
        <section class="relative min-h-screen bg-[url('/images/aboutimagenresize.jpg')] bg-cover bg-center bg-no-repeat">
            <img class="absolute top-0 left-0 w-[144px] h-auto block z-10" src="/images/AboutWhite-02.png" alt="About" />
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
