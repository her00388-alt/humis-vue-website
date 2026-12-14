import {createRouter, createWebHistory} from 'vue-router'

import HumisHomepage from "@/views/HumisHomepage.vue";
import AboutUs from '@/views/AboutUs.vue'
import ContactUs from "@/views/ContactUs.vue";
import FacultyAndStaffLandingPage from "@/views/faculty-and-staff/FacultyAndStaffLandingPage.vue";
import FacultyListing from "@/views/faculty-and-staff/FacultyListing.vue";
import StaffListing from "@/views/faculty-and-staff/StaffListing.vue";
import NewFaculty from "@/views/faculty-and-staff/NewFaculty.vue";
import FacultyDetails from "@/views/faculty-and-staff/FacultyDetails.vue";
import UndergradLP from "@/views/undergrad/UndergradLP.vue";
import Advising from "@/views/undergrad/Advising.vue";
import UndergradLayout from "@/views/undergrad/UndergradLayout.vue";
import AdvisingNav from "@/views/undergrad/AdvisingNav.vue";
import UndergradNav from "@/views/undergrad/UndergradNav.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HumisHomepage,
      meta: {
        title: 'Home page',
        hideMe: true,
      }
    },
    {
      path: '/about',
      name: 'about',
      component: AboutUs,
      meta: {
        title: 'About Us',
        showInNav: true,
      }
    },
    {
      path: '/contact-us',
      name: 'contact-us',
      component: ContactUs,
      meta: {
        title: 'Contact Us',
        showInNav: true,
      }
    },
    {
      path: '/faculty-and-staff',
      name: 'faculty-and-staff',
      component: FacultyAndStaffLandingPage,
      showInNav: true,
      redirect: {name: 'new-faculty'},
      /* These are this pages's (route's) child routes (or pages) */
      children: [
        {
          path: 'new-faculty',
          name: 'new-faculty',
          component: NewFaculty,
          showInNav: true,
        },
        {
          path: 'faculty-listing',
          name: 'faculty-listing',
          component: FacultyListing,
          showInNav: true,
        },
        {
          path: 'staff-listing',
          name: 'staff-listing',
          component: StaffListing,
          showInNav: true,
        },
        {
          path: 'faculty-details/:facultyId',
          name: 'faculty-details',
          component: FacultyDetails,
          showInNav: true,
        }
      ],
      meta: {
        title: 'Faculty and Staff',
        showInNav: true,
      }
    },
    {
      path: '/undergrad',
      name: 'undergrad',
      component: UndergradLayout,
      redirect: { name: 'undergrad-lp' },
      meta: {
        title: 'Undergraduate Students',
        showInNav: true,
      },
      children: [
        {
          path: '',
          name: 'undergrad-lp',
          components: {
            default: UndergradLP,
            sidenav: UndergradNav,
          },
        },
        {
          path: 'advising',
          name: 'advising',
          components: {
            default: Advising,
            sidenav: AdvisingNav,
          },
        },
      ]
    }
  ],

})

export default router