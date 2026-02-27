<script setup>
import { ref, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import api from '../api';
import MovieCard from './MovieCard.vue';
import MovieTable from './MovieTable.vue';
import { useGlobalStore } from '../stores/counter';

const route = useRoute();
const globalStore = useGlobalStore();
const user = globalStore.user;

const loading = ref(true);
const allMovies = ref([]);
const movies = ref([]);

const fetchMovies = async () => {
  loading.value = true;
  try {
    const { data } = await api.get('/movies/getMovies');
    allMovies.value = data.movies;
    applyFilters();
  } catch (err) {
    console.error('Failed to fetch movies:', err);
  } finally {
    loading.value = false;
  }
};

const applyFilters = () => {
  let filtered = [...allMovies.value];

  if (route.query.search) {
    const q = route.query.search.toLowerCase();
    filtered = filtered.filter(m => m.title.toLowerCase().includes(q));
  }

  if (route.query.genre) {
    filtered = filtered.filter(m => m.genre === route.query.genre);
  }

  movies.value = filtered;
};

watch(() => route.query, applyFilters);
onMounted(fetchMovies);
</script>

<template>
  <section class="movies-page">


    <div v-if="loading" class="loading-state">Loading...</div>

    <template v-else>

      <MovieTable v-if="user.isAdmin" :movies="movies" @refresh="fetchMovies" />


      <div v-else>
        <div class="page-header">
          <h2 class="page-title">
            {{ route.query.genre ? route.query.genre : route.query.search ? `Results for "${route.query.search}"` : 'All Movies' }}
          </h2>
          <p class="movie-count">{{ movies.length }} {{ movies.length === 1 ? 'title' : 'titles' }}</p>
        </div>

        <div v-if="movies.length === 0" class="empty-state">
          No movies found.
        </div>

        <div v-else class="movies-grid">
          <div v-for="movie in movies" :key="movie._id">
            <MovieCard :movie="movie" />
          </div>
        </div>
      </div>
    </template>

  </section>
</template>

<style scoped>
.movies-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2.5rem 1.5rem;
}

.loading-state {
  text-align: center;
  padding: 4rem;
  color: #888;
  font-size: 0.85rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.page-header {
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid #111;
}

.page-label {
  font-size: 0.68rem;
  letter-spacing: 0.15em;
  color: #888;
  margin: 0 0 0.4rem;
  font-weight: 500;
}

.page-title {
  font-size: 1.6rem;
  font-weight: 700;
  color: #111;
  margin: 0 0 0.3rem;
}

.movie-count {
  font-size: 0.8rem;
  color: #aaa;
  margin: 0;
}

.movies-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;
}

@media (min-width: 640px) {
  .movies-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (min-width: 1024px) {
  .movies-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.empty-state {
  text-align: center;
  padding: 4rem;
  color: #aaa;
  font-size: 0.85rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  border: 1px dashed #e0e0e0;
}
</style>