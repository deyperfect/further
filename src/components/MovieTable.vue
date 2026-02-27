<script setup>
import { ref } from 'vue';
import api from '../api';

const props = defineProps({
  movies: { type: Array, required: true }
});

const emit = defineEmits(['refresh']);

const showForm = ref(false);
const formLoading = ref(false);
const form = ref({ title: '', director: '', year: '', description: '', genre: '', image: '' });

const editingMovie = ref(null);
const editForm = ref({ title: '', director: '', year: '', genre: '', image: '', description: '' });
const editLoading = ref(false);

const addMovie = async () => {
  formLoading.value = true;
  try {
    await api.post('/movies/addMovie', form.value);
    form.value = { title: '', director: '', year: '', description: '', genre: '', image: '' };
    showForm.value = false;
    emit('refresh');
  } catch (err) {
    console.error('Failed to add movie:', err);
  } finally {
    formLoading.value = false;
  }
};

const deleteMovie = async (movieId) => {
  if (!confirm('Delete this movie?')) return;
  try {
    await api.delete(`/movies/deleteMovie/${movieId}`);
    emit('refresh');
  } catch (err) {
    console.error('Failed to delete movie:', err);
  }
};

const startEdit = (movie) => {
  editingMovie.value = movie._id;
  editForm.value = {
    title: movie.title,
    director: movie.director,
    year: movie.year,
    genre: movie.genre,
    image: movie.image || '',
    description: movie.description
  };
};

const cancelEdit = () => {
  editingMovie.value = null;
};

const saveEdit = async (movieId) => {
  editLoading.value = true;
  try {
    await api.patch(`/movies/updateMovie/${movieId}`, editForm.value);
    editingMovie.value = null;
    emit('refresh');
  } catch (err) {
    console.error('Failed to update movie:', err);
  } finally {
    editLoading.value = false;
  }
};
</script>

<template>
  <div class="admin-panel">

    <div class="panel-header">
      <div class="panel-title">
        <h2>Movie Management</h2>
      </div>
      <button id="addMovie" class="btn-add" @click="showForm = !showForm">
        {{ showForm ? '✕ Cancel' : '+ Add Movie' }}
      </button>
    </div>

    <div v-if="showForm" class="add-form">
      <p class="form-heading">NEW ENTRY</p>
      <div class="form-grid">
        <div class="field">
          <label>Title</label>
          <input type="text" v-model="form.title" />
        </div>
        <div class="field">
          <label>Director</label>
          <input type="text" v-model="form.director" />
        </div>
        <div class="field">
          <label>Year</label>
          <input type="number" v-model="form.year" />
        </div>
        <div class="field">
          <label>Genre</label>
          <input type="text" v-model="form.genre" />
        </div>
        <div class="field full">
          <label>Image URL</label>
          <input type="text" v-model="form.image" />
        </div>
        <div class="field full">
          <label>Description</label>
          <textarea v-model="form.description" rows="3" ></textarea>
        </div>
      </div>
      <button class="btn-submit" @click="addMovie" :disabled="formLoading">
        {{ formLoading ? 'Adding...' : 'Add Movie' }}
      </button>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Director</th>
            <th>Year</th>
            <th>Genre</th>
            <th>Comments</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <template v-for="movie in movies" :key="movie._id">
            <tr :class="{ editing: editingMovie === movie._id }">

              <template v-if="editingMovie === movie._id">
                <td><input type="text" v-model="editForm.title" /></td>
                <td><input type="text" v-model="editForm.director" /></td>
                <td><input type="number" v-model="editForm.year" /></td>
                <td><input type="text" v-model="editForm.genre" /></td>
                <td>{{ movie.comments?.length || 0 }}</td>
                <td class="actions">
                  <button class="act-save" @click="saveEdit(movie._id)" :disabled="editLoading">
                    {{ editLoading ? '...' : 'Save' }}
                  </button>
                  <button class="act-cancel" @click="cancelEdit">Cancel</button>
                </td>
              </template>

              <template v-else>
                <td class="title-cell">{{ movie.title }}</td>
                <td>{{ movie.director }}</td>
                <td>{{ movie.year }}</td>
                <td><span class="genre-tag">{{ movie.genre }}</span></td>
                <td>{{ movie.comments?.length || 0 }}</td>
                <td class="actions">
                  <router-link :to="`/movies/${movie._id}`" class="act-view">View</router-link>
                  <button class="act-edit" @click="startEdit(movie)">Update</button>
                  <button class="act-delete" @click="deleteMovie(movie._id)">Delete</button>
                </td>
              </template>
            </tr>

            <tr v-if="editingMovie === movie._id" class="image-row">
              <td colspan="6">
                <div class="image-field">
                  <label>Image URL</label>
                  <input type="text" v-model="editForm.image" placeholder="https://..." />
                </div>
              </td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid #111;
}

.panel-label {
  font-size: 0.7rem;
  letter-spacing: 0.15em;
  color: #888;
  display: block;
  margin-bottom: 0.25rem;
}

.panel-title h2 {
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0;
}

.btn-add {
  background: #111;
  color: #fff;
  border: none;
  padding: 0.5rem 1.1rem;
  font-size: 0.8rem;
  letter-spacing: 0.05em;
  cursor: pointer;
  transition: background 0.15s;
}

.btn-add:hover {
  background: #333;
}

.add-form {
  background: #f7f7f5;
  border: 1px solid #e0e0e0;
  padding: 1.5rem;
  margin-bottom: 2rem;
}

.form-heading {
  font-size: 0.7rem;
  letter-spacing: 0.15em;
  color: #888;
  margin: 0 0 1rem;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.field.full {
  grid-column: 1 / -1;
}

.field label {
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  color: #555;
  text-transform: uppercase;
}

.field input,
.field textarea {
  border: 1px solid #ccc;
  padding: 0.5rem 0.65rem;
  font-size: 0.875rem;
  background: #fff;
  outline: none;
  transition: border-color 0.15s;
}

.field input:focus,
.field textarea:focus {
  border-color: #111;
}

.btn-submit {
  margin-top: 1rem;
  background: #111;
  color: #fff;
  border: none;
  padding: 0.55rem 1.4rem;
  font-size: 0.8rem;
  cursor: pointer;
  transition: background 0.15s;
}

.btn-submit:hover:not(:disabled) {
  background: #333;
}

.btn-submit:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.table-wrap {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.875rem;
}

thead tr {
  border-bottom: 2px solid #111;
}

th {
  font-size: 0.68rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #888;
  padding: 0.6rem 0.75rem;
  text-align: left;
  font-weight: 500;
}

td {
  padding: 0.75rem;
  border-bottom: 1px solid #eee;
  vertical-align: middle;
  color: #222;
}

tbody tr:hover {
  background: #fafaf8;
}

tbody tr.editing {
  background: #fffdf0;
}

tbody tr.editing td {
  border-bottom: none;
}

tbody tr.editing input {
  width: 100%;
  border: 1px solid #ccc;
  padding: 0.35rem 0.5rem;
  font-size: 0.85rem;
  outline: none;
  background: #fff;
}

tbody tr.editing input:focus {
  border-color: #111;
}

.title-cell {
  font-weight: 500;
}

.genre-tag {
  font-size: 0.72rem;
  letter-spacing: 0.06em;
  background: #f0f0ee;
  padding: 0.2rem 0.5rem;
  border-radius: 2px;
  text-transform: uppercase;
}

.image-row td {
  background: #fffdf0;
  padding: 0.5rem 0.75rem 0.85rem;
  border-bottom: 1px solid #eee;
}

.image-field {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.image-field label {
  font-size: 0.68rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #888;
  white-space: nowrap;
}

.image-field input {
  flex: 1;
  border: 1px solid #ccc;
  padding: 0.35rem 0.5rem;
  font-size: 0.85rem;
  outline: none;
}

.image-field input:focus {
  border-color: #111;
}

.actions {
  display: flex;
  justify-content: center;
  gap: 0.4rem;
  align-items: center;
}

.act-view,
.act-edit,
.act-save,
.act-cancel,
.act-delete {
  font-size: 0.72rem;
  letter-spacing: 0.05em;
  padding: 0.3rem 0.65rem;
  border: 1px solid;
  cursor: pointer;
  background: transparent;
  text-decoration: none;
  transition: all 0.15s;
}

.act-view {
  border-color: #111;
  color: #111;
}
.act-view:hover { background: #111; color: #fff; }

.act-edit {
  border-color: #888;
  color: #555;
}
.act-edit:hover { border-color: #111; color: #111; }

.act-save {
  border-color: #2d6a4f;
  color: #2d6a4f;
}
.act-save:hover { background: #2d6a4f; color: #fff; }

.act-cancel {
  border-color: #bbb;
  color: #888;
}
.act-cancel:hover { border-color: #888; color: #333; }

.act-delete {
  border-color: #c0392b;
  color: #c0392b;
}
.act-delete:hover { background: #c0392b; color: #fff; }
</style>