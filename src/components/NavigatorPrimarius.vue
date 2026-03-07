<script setup lang="ts">
import { House, Menu } from 'lucide-vue-next'

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu'

import { Toggle } from '@/components/ui/toggle'
import { onMounted, onUnmounted, ref } from 'vue'

interface MenuItems {
  label: string
  href: string
  onClick?: () => void
}

interface Props {
  items: MenuItems[]
  homeRoute: string
  navClass?: string
}

withDefaults(defineProps<Props>(), {
  homeRoute: '/',
  navClass: '',
})

const videreMenu = ref<boolean>(true)

const handleResize = () => {
  if (window.innerWidth <= 640) {
    videreMenu.value = false
  } else {
    videreMenu.value = true
  }
}

onMounted(() => {
  handleResize()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})
</script>

<template>
  <div>
    <Toggle
      class="fixed right-4 top-2 z-[110] border border-black/15 bg-white/50 text-slate-700 backdrop-blur hover:bg-white hover:text-black"
      @click="videreMenu = !videreMenu"
    >
      <Menu />
    </Toggle>

    <nav
      v-if="videreMenu"
      :class="[
        'fixed left-1/2 top-2 z-[100] flex w-[11rem] -translate-x-1/2 flex-col items-center justify-center gap-3 rounded-2xl bg-white/10 px-3 py-2 backdrop-blur-2xl sm:w-auto sm:max-w-[calc(100%-1rem)] sm:flex-row sm:rounded-full',
        navClass,
      ]"
    >
      <RouterLink :to="homeRoute">
        <House class="h-8 w-8 rounded-md p-1 text-slate-700 transition-colors hover:bg-black/10 hover:text-black" />
      </RouterLink>

      <NavigationMenu>
        <NavigationMenuList class="flex flex-col items-center sm:flex-row">
          <NavigationMenuItem v-for="item in items" :key="item.label">
            <a
              :href="item.href"
              @click.prevent="item.onClick ? item.onClick() : null"
            >
              <NavigationMenuLink
                :class="[
                  navigationMenuTriggerStyle(),
                  'text-md bg-transparent text-slate-700 hover:bg-black/10 hover:text-black transition-all',
                ]"
              >
                {{ item.label }}
              </NavigationMenuLink>
            </a>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </nav>
  </div>
</template>
