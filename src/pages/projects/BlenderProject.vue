<template>
  <div class="min-h-screen bg-black text-white flex flex-col">
    <section class="w-full p-0 m-0">
      <img
        src="/images/blender/3dmodelingtitle-01.png"
        alt="3D Modeling"
        class="block h-auto w-[clamp(20rem,52vw,54rem)]"
      />
    </section>

    <div class="flex-1"></div>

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

.project-small-text {
  font-family: 'NeueHaasGrotText65', sans-serif;
}
</style>
