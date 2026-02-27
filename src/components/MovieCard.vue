<script setup>
defineProps({
  movie: {
    type: Object,
    required: true,
  },
});
</script>

<template>
  <div class="movie-card">
    <div class="movie-img-wrapper">
      <img
        v-if="movie.image"
        :src="movie.image"
        class="movie-img"
        alt="Movie Poster"
      />
      <div v-else class="movie-img-placeholder">
        <span>No Image</span>
      </div>
    </div>

    <div class="movie-info">
      <h5 class="movie-title">{{ movie.title }}</h5>
      <div class="movie-meta">
        <span class="movie-year">{{ movie.year }}</span>
        <span class="movie-genre">{{ movie.genre }}</span>
      </div>
    </div>

    <router-link :to="`/movies/${movie._id}`" class="btn-view">
      View Movie
    </router-link>
  </div>
</template>

<style scoped>
.movie-card {
  display: flex;
  flex-direction: column;
  border: 1px solid #e0e0e0;
  background: #fff;
  padding: 0.75rem;
  transition: transform 0.2s, box-shadow 0.2s;
}

.movie-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
}

.movie-img-wrapper {
  width: 70%;
  margin: 0 auto 0.75rem;
  aspect-ratio: 2 / 3;
  overflow: hidden;
}

.movie-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.movie-img-placeholder {
  width: 100%;
  height: 100%;
  background-color: #f7f7f5;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px dashed #ccc;
}

.movie-img-placeholder span {
  font-size: 0.7rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #aaa;
}

.movie-info {
  padding: 0.25rem 0 0.5rem;
  flex: 1;
}

.movie-title {
  font-size: 0.9rem;
  font-weight: 600;
  margin-bottom: 0.3rem;
  color: #111;
}

.movie-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.movie-year {
  color: #888;
  font-size: 0.8rem;
}

.movie-genre {
  font-size: 0.68rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #555;
  background: #f0f0ee;
  padding: 0.15rem 0.45rem;
}

.btn-view {
  display: block;
  text-align: center;
  border: 1px solid #111;
  color: #111;
  text-decoration: none;
  padding: 0.45rem;
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  font-weight: 500;
  transition: all 0.15s;
  margin-top: 0.25rem;
}

.btn-view:hover {
  background: #111;
  color: #fff;
}
</style>