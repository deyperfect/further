<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import api from '../api';
import { useGlobalStore } from '../stores/counter';

const route = useRoute();
const globalStore = useGlobalStore();
const user = globalStore.user;

const movie = ref({});
const loading = ref(true);
const newComment = ref('');
const commentLoading = ref(false);

const fetchMovie = async () => {
  loading.value = true;
  try {
    const { data } = await api.get(`/movies/getMovie/${route.params.id}`);
    movie.value = data;
  } catch (err) {
    console.error('Failed to fetch movie:', err);
  } finally {
    loading.value = false;
  }
};

const addComment = async () => {
  if (!newComment.value.trim()) return;
  commentLoading.value = true;
  try {
    const { data } = await api.patch(`/movies/addComment/${route.params.id}`, { comment: newComment.value });
    movie.value.comments.push(data.comment);
    newComment.value = '';
  } catch (err) {
    console.error('Failed to add comment:', err);
  } finally {
    commentLoading.value = false;
  }
};

const deleteComment = async (commentId) => {
  try {
    await api.delete(`/movies/deleteComment/${route.params.id}/${commentId}`);
    movie.value.comments = movie.value.comments.filter(c => c._id !== commentId);
  } catch (err) {
    console.error('Failed to delete comment:', err);
  }
};

const canDeleteComment = (comment) => {
  if (!user.token) return false;
  return user.isAdmin || comment.userId._id === user.id;
};

onMounted(fetchMovie);
</script>

<template>
  <div class="details-page">
    <div v-if="loading" class="loading-state">Loading...</div>

    <div v-else class="details-inner">


      <div class="movie-hero">
        <div class="poster-wrap">
          <img
            v-if="movie.image"
            :src="movie.image"
            alt="Movie Poster"
            class="poster-img"
          />
          <div v-else class="poster-placeholder">No Image</div>
        </div>

        <div class="movie-meta">
          <h1 class="movie-title">{{ movie.title }}</h1>
          <div class="meta-row">
            <span class="meta-year">{{ movie.year }}</span>
            <span class="meta-dot">·</span>
            <span class="meta-director">{{ movie.director }}</span>
            <span class="genre-tag">{{ movie.genre }}</span>
          </div>
          <p class="movie-description">{{ movie.description }}</p>
        </div>
      </div>

      <div class="divider"></div>


      <div class="comments-section">
        <p class="section-label">COMMENTS</p>
        <h3 class="section-title">Discussion</h3>


        <div v-if="user.token" class="comment-form">
          <textarea
            v-model="newComment"
            placeholder="Share your thoughts..."
            rows="3"
          ></textarea>
          <button id="addComment" @click="addComment" :disabled="commentLoading" class="btn-post">
            {{ commentLoading ? 'Posting...' : 'Post Comment' }}
          </button>
        </div>
        <p v-else class="login-prompt">
          <router-link to="/login">Login</router-link> to leave a comment.
        </p>


        <div class="comment-list">
          <div
            v-for="comment in movie.comments"
            :key="comment._id"
            class="comment-item"
          >
            <div class="comment-body">
              <span class="comment-author">{{ comment.userId?.username || 'Unknown' }}</span>
              <p class="comment-text">{{ comment.comment }}</p>
            </div>
            <button
              v-if="canDeleteComment(comment)"
              @click="deleteComment(comment._id)"
              class="btn-delete"
            >
              Delete
            </button>
          </div>

        </div>
      </div>

    </div>
  </div>
</template>

<style scoped>
.details-page {
  max-width: 900px;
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


.movie-hero {
  display: flex;
  gap: 2.5rem;
  align-items: flex-start;
}

.poster-wrap {
  flex-shrink: 0;
  width: 200px;
  aspect-ratio: 2 / 3;
  overflow: hidden;
  border: 1px solid #e0e0e0;
}

.poster-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.poster-placeholder {
  width: 100%;
  height: 100%;
  background: #f7f7f5;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.7rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #aaa;
  border: 1px dashed #ccc;
}

.movie-meta {
  flex: 1;
  padding-top: 0.5rem;
}

.meta-label {
  font-size: 0.68rem;
  letter-spacing: 0.15em;
  color: #888;
  margin: 0 0 0.4rem;
  font-weight: 500;
}

.movie-title {
  font-size: 2rem;
  font-weight: 700;
  color: #111;
  margin: 0 0 0.75rem;
  line-height: 1.2;
  padding-bottom: 0.75rem;
  border-bottom: 2px solid #111;
}

.meta-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1.25rem;
  flex-wrap: wrap;
}

.meta-year {
  font-size: 0.85rem;
  color: #888;
}

.meta-dot {
  color: #ccc;
}

.meta-director {
  font-size: 0.85rem;
  color: #555;
}

.genre-tag {
  font-size: 0.68rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  background: #f0f0ee;
  padding: 0.2rem 0.5rem;
  color: #555;
  margin-left: 0.5rem;
}

.movie-description {
  font-size: 0.9rem;
  color: #444;
  line-height: 1.7;
  margin: 0;
}


.divider {
  border: none;
  border-top: 1px solid #e0e0e0;
  margin: 2.5rem 0;
}

.section-label {
  font-size: 0.68rem;
  letter-spacing: 0.15em;
  color: #888;
  margin: 0 0 0.4rem;
  font-weight: 500;
}

.section-title {
  font-size: 1.2rem;
  font-weight: 600;
  color: #111;
  margin: 0 0 1.5rem;
  padding-bottom: 0.75rem;
  border-bottom: 2px solid #111;
}

.comment-form {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 2rem;
}

.comment-form textarea {
  border: 1px solid #ccc;
  padding: 0.65rem 0.75rem;
  font-size: 0.875rem;
  font-family: inherit;
  outline: none;
  resize: vertical;
  transition: border-color 0.15s;
  background: #fff;
}

.comment-form textarea:focus {
  border-color: #111;
}

.btn-post {
  align-self: flex-start;
  background: #111;
  color: #fff;
  border: none;
  padding: 0.55rem 1.25rem;
  font-size: 0.8rem;
  letter-spacing: 0.05em;
  font-family: inherit;
  cursor: pointer;
  transition: background 0.15s;
}

.btn-post:hover:not(:disabled) {
  background: #333;
}

.btn-post:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.login-prompt {
  font-size: 0.875rem;
  color: #888;
  margin-bottom: 1.5rem;
}

.login-prompt a {
  color: #111;
  font-weight: 600;
  text-decoration: none;
}

.comment-list {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.comment-item {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 1rem 0;
  border-bottom: 1px solid #eee;
}

.comment-author {
  font-size: 0.78rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #111;
  display: block;
  margin-bottom: 0.3rem;
}

.comment-text {
  font-size: 0.875rem;
  color: #444;
  margin: 0;
  line-height: 1.6;
}

.btn-delete {
  flex-shrink: 0;
  background: transparent;
  border: 1px solid #e0e0e0;
  color: #c0392b;
  padding: 0.25rem 0.65rem;
  font-size: 0.72rem;
  letter-spacing: 0.05em;
  cursor: pointer;
  font-family: inherit;
  transition: all 0.15s;
  margin-left: 1rem;
}

.btn-delete:hover {
  background: #c0392b;
  color: #fff;
  border-color: #c0392b;
}

.no-comments {
  font-size: 0.85rem;
  color: #aaa;
  padding: 1.5rem 0;
  text-align: center;
  letter-spacing: 0.05em;
}

@media (max-width: 600px) {
  .movie-hero {
    flex-direction: column;
  }
  .poster-wrap {
    width: 140px;
  }
}
</style>