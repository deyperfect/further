import { createRouter, createWebHistory } from 'vue-router'
import LoginPage from '@/pages/LoginPage.vue';
import RegisterPage from '@/pages/RegisterPage.vue';
import MoviesPage from '@/pages/MoviesPage.vue';
import MovieDetailsPage from '@/pages/MovieDetailsPage.vue';
import HomePage from '@/pages/HomePage.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", name: "Home", component: HomePage },
    { path: "/login", name: "Login", component: LoginPage },
    { path: "/register", name: "Register", component: RegisterPage },
    { path: "/movies", name: "Movies", component: MoviesPage },
    { path: "/movies/:id", name: "Details", component: MovieDetailsPage },
  ],
})

export default router
