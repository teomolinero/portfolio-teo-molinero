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
      class="fixed right-4 top-2 z-[110] bg-black/80 text-white backdrop-blur hover:bg-white hover:text-black"
      @click="videreMenu = !videreMenu"
    >
      <Menu />
    </Toggle>

    <nav
      v-if="videreMenu"
      :class="[
        'fixed left-0 right-0 top-0 z-[100] flex w-full flex-col items-center justify-center gap-3 bg-black px-4 py-3 sm:flex-row',
        navClass,
      ]"
    >
      <RouterLink :to="homeRoute" class="absolute left-4 top-2 sm:top-1/2 sm:-translate-y-1/2">
        <House class="h-7 w-7 rounded-md p-1 text-white transition-colors hover:bg-white hover:text-black" />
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
                  'text-md bg-transparent text-white hover:bg-white hover:text-black transition-all',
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
