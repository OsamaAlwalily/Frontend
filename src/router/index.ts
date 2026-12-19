import { createRouter, createWebHistory, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import Student from '../components/Student.vue'
import SearchStudents from '../components/SearchStudents.vue'

const router = createRouter({
  history: createWebHistory('/webservicesbasicfront/'),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/student',
      name: 'Student',
      component: Student,
    },
    {
      path: '/searchStudents',
      name: 'SearchStudents',
      component: SearchStudents,
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },
  ],
})

export default router
