<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useGlobalStore } from "../stores/counter";
import api from "../api";

const router = useRouter();
const globalStore = useGlobalStore();
const user = globalStore.user;

const movies = ref([]);

const fetchGenres = async () => {
  try {
    const { data } = await api.get('/movies/getMovies');
    movies.value = data.movies;
  } catch (err) {
    console.error('Failed to fetch genres:', err);
  }
};

const logout = () => {
  localStorage.removeItem("token");
  globalStore.getUserDetails(null);
  router.push("/login");
};

onMounted(fetchGenres);
</script>

<template>
  <nav class="navbar navbar-expand-lg bg-body-tertiary sticky-top">
    <div class="container">
      <router-link to="/" class="navbar-brand">Further</router-link>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarSupportedContent">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          
          <li v-if="user.isAdmin" class="nav-item">
            <router-link to="/movies" class="nav-link">Dashboard</router-link>
          </li>

          <li v-else class="nav-item">
            <router-link to="/movies" class="nav-link">Browse Movies</router-link>
          </li>
        </ul>

        <ul class="navbar-nav">
          <li v-if="globalStore.user.token" class="nav-item">
            <a href="#" @click.prevent="logout" class="nav-link logout-btn">Logout</a>
          </li>
          <template v-else>
            <li class="nav-item">
              <router-link to="/login" class="nav-link">Login</router-link>
            </li>
            <li class="nav-item">
              <router-link to="/register" class="nav-link">Register</router-link>
            </li>
          </template>
        </ul>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar-brand {
  font-family: 'Syne Mono', serif;
  font-size: 2rem;
}
</style>