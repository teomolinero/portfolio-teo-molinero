<template>
  <div class="min-h-screen bg-white text-white">
    <section class="flex justify-start bg-white p-0 m-0">
      <RouterLink
        :to="{ name: 'projects' }"
        class="inline-block"
      >
        <img
          src="/images/Design.png"
          alt="Design"
          class="block h-auto w-[clamp(14rem,32vw,28rem)]"
        />
      </RouterLink>
    </section>

    <section class="flex min-h-[32vh] items-center justify-center bg-[#b5162c] px-6 py-12 sm:px-10">
      <img
        src="/images/ira/logoIra.png"
        alt="IRA"
        class="h-auto w-[clamp(12rem,28vw,24rem)] object-contain"
      />
    </section>

    <section class="flex min-h-[32vh] items-center justify-center bg-[#182131] px-6 py-12 sm:px-10">
      <img
        src="/images/ira/logoCrefad.png"
        alt="Crefad"
        class="h-auto w-[clamp(14rem,30vw,26rem)] object-contain"
      />
    </section>

    <section class="flex min-h-[32vh] items-center justify-center bg-[#7a86c9] px-6 py-12 sm:px-10">
      <h1 class="conqueridor-title text-center text-[clamp(2.2rem,7vw,5.6rem)] leading-none text-white">
        Conqueridor
      </h1>
    </section>

    <footer class="bg-black px-3 py-5 text-white sm:px-4">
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

.conqueridor-title {
  font-family: 'NeueHaasGrotText65', sans-serif;
}

.project-small-text {
  font-family: 'NeueHaasGrotText65', sans-serif;
}
</style>
