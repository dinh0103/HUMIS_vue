import { createRouter, createWebHistory } from 'vue-router'

import HumisHomepage from "@/views/HumisHomepage.vue";
import AboutUs from '@/views/AboutUs.vue'
import ContactUs from "@/views/ContactUs.vue";
import FacultyAndStaffLandingPage from "@/views/faculty-and-staff/FacultyAndStaffLandingPage.vue";
import FacultyListing from "@/views/faculty-and-staff/FacultyListing.vue";
import StaffListing from "@/views/faculty-and-staff/StaffListing.vue";
import NewFaculty from "@/views/faculty-and-staff/NewFaculty.vue";
import FacultyDetails from "@/views/faculty-and-staff/FacultyDetails.vue";
import UndergraduateStudentsLandingPage from "@/views/undergrad-students/UndergraduateStudentsLandingPage.vue";
import Advising from "@/views/undergrad-students/Advising.vue";
import Requirements from "@/views/undergrad-students/Requirements.vue";
import UndergradOverview from "@/views/undergrad-students/UndergradOverview.vue";
import Scholarships from "@/views/undergrad-students/Scholarships.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HumisHomepage,
      meta: {
        prettyName: 'Home page',
        hideMe: true,
      }
    },

    {
      path: '/about',
      name: 'about',
      component: AboutUs,
      meta: {
        prettyName: 'About Us',
      }
    },

    {
      path: '/contact-us',
      name: 'contact-us',
      component: ContactUs,
      meta: {
        prettyName: 'Contact Us',
      }
    },

    {
      path: '/faculty-and-staff',
      name: 'faculty-and-staff',
      component: FacultyAndStaffLandingPage,
      redirect: { name: 'new-faculty'},
      children: [
        {
          path: 'new-faculty',
          name: 'new-faculty',
          component: NewFaculty,
        },
        {
          path: 'faculty-listing',
          name: 'faculty-listing',
          component: FacultyListing,
        },
        {
          path: 'staff-listing',
          name: 'staff-listing',
          component: StaffListing,
        },
        {
          path: 'faculty-details/:facultyId',
          name: 'faculty-details',
          component: FacultyDetails,
        }
      ],
      meta: {
        prettyName: 'Faculty and Staff',
      }
    },

    {
      path: '/undergraduate-students',
      name: 'undergraduate-students',
      component: UndergraduateStudentsLandingPage,
      redirect: { name: 'undergrad-overview' },
      children: [
        {
          path: 'advising',
          name: 'advising',
          component: Advising,
        },
        {
          path: 'requirements',
          name: 'requirements',
          component: Requirements,
        },
        {
          path: 'overview',
          name: 'undergrad-overview',
          component: UndergradOverview,
        },
        {
          path: 'scholarships',
          name: 'scholarships',
          component: Scholarships,
        },
      ],
      meta: {
        prettyName: 'Undergraduate Students',
      }
    }
  ]
})

export default router