import About from "@/pages/about/About.vue";
import Contact from "@/pages/contact/Contact.vue";
import Home from "@/pages/home/Home.vue";
import BlenderProject from "@/pages/projects/BlenderProject.vue";
import ConectaProject from "@/pages/projects/ConectaProject.vue";
import IllustrationProject from "@/pages/projects/IllustrationProject.vue";
import IraProject from "@/pages/projects/IraProject.vue";
import MindTripProject from "@/pages/projects/MindTripProject.vue";
import PhotosProject from "@/pages/projects/PhotosProject.vue";
import Projects from "@/pages/projects/Projects.vue";
import { createRouter, createWebHashHistory } from "vue-router";



export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  scrollBehavior(to) {
    if (to.name === "projects-ira" && to.hash) {
      return false
    }
    if (to.hash) {
      return {
        el: to.hash,
        behavior: "smooth"
      }
    }
    return { top: 0 }
  },

  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/about',
      name: 'about',
      component: About
    },
    {
      path: '/contact',
      name: 'contact',
      component: Contact
    },
    {
      path: '/projects',
      name: 'projects',
      component: Projects
    },
    {
      path: '/projects/conecta',
      name: 'projects-conecta',
      component: ConectaProject
    },
    {
      path: '/projects/ira',
      name: 'projects-ira',
      component: IraProject
    },
    {
      path: '/projects/photos',
      name: 'projects-photos',
      component: PhotosProject
    },
    {
      path: '/projects/blender',
      name: 'projects-blender',
      component: BlenderProject
    },
    {
      path: '/projects/illustration',
      name: 'projects-illustration',
      component: IllustrationProject
    },
    {
      path: '/projects/mindtrip',
      name: 'projects-mindtrip',
      component: MindTripProject
    },
    {
      path: '/:pathMatch(.*)',
      redirect: '/'
    }
  ]
})
