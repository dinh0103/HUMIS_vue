import { createRouter, createWebHistory } from 'vue-router'

import HumisHomepage from "@/views/HumisHomepage.vue";
import AboutUs from '@/views/AboutUs.vue'
import ContactUs from "@/views/ContactUs.vue";
import FriendsAlumni from "@/views/FriendsAlumni.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HumisHomepage,
      meta: {
        prettyName: 'Home Page',
        hideMe: true,
      }
    },
    {
      path: '/about',
      name: 'about',
      component: AboutUs,
      meta: {
        prettyName: 'About Page',
      }
    },
    {
      path: '/contact-us',
      name: 'contact-us',
      component: ContactUs,
      meta : {
        prettyName: 'Contact Us',
      }
    },
    {
      path: '/friends-alumni',
      name: 'friends-alumni',
      component: FriendsAlumni,
      meta : {
        prettyName: 'Friends & Alumni',
      }
    },
  ],
})

export default router
