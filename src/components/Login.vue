<script setup>
import { ref } from "vue";
import api from "../api";
import { useGlobalStore } from "../stores/counter";
import { useRouter } from "vue-router";

const email = ref("");
const password = ref("");
const loading = ref(false);
const globalStore = useGlobalStore();
const router = useRouter();

const login = async () => {
    loading.value = true;
    try {
        const res = await api.post("/users/login", {
            email: email.value,
            password: password.value
        })
        const token = res.data.access || res.data.token;
        localStorage.setItem("token", token);
        try { await globalStore.getUserDetails(token); }
        catch (storeError) { console.error("Store Fetch Failed:", storeError); }
        router.push("/movies");
    } catch (err) {
        console.error("Full Error Object:", err);
    } finally {
        loading.value = false;
    }
}
</script>

<template>
  <section class="auth-section">
    <div class="auth-card">
      <h2>Welcome Back</h2>

      <form @submit.prevent="login">
        <div class="field">
          <label for="email">Email</label>
          <input type="email" id="email" name="email" v-model="email" />
        </div>
        <div class="field">
          <label for="password">Password</label>
          <input type="password" id="password" name="password" v-model="password" />
        </div>

        <button type="submit" class="btn-submit" :disabled="loading">
          <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
          {{ loading ? "Logging in..." : "Login" }}
        </button>

        <p class="auth-footer">
          Don't have an account?
          <router-link to="/register">Register here</router-link>
        </p>
      </form>
    </div>
  </section>
</template>

<style scoped>
.auth-section {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background: #f7f7f5;
}

.auth-card {
  width: 100%;
  max-width: 420px;
  background: #fff;
  border: 1px solid #e0e0e0;
  padding: 2.5rem;
}

.auth-label {
  font-size: 0.68rem;
  letter-spacing: 0.15em;
  color: #888;
  margin: 0 0 0.5rem;
  font-weight: 500;
}

h2 {
  font-size: 1.6rem;
  font-weight: 600;
  margin: 0 0 2rem;
  color: #111;
  padding-bottom: 1rem;
  border-bottom: 2px solid #111;
}

form {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.field label {
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #555;
  font-weight: 500;
}

.field input {
  border: 1px solid #ccc;
  padding: 0.6rem 0.75rem;
  font-size: 0.9rem;
  outline: none;
  background: #fff;
  transition: border-color 0.15s;
  font-family: inherit;
}

.field input:focus {
  border-color: #111;
}

.btn-submit {
  margin-top: 0.5rem;
  background: #111;
  color: #fff;
  border: none;
  padding: 0.7rem;
  font-size: 0.85rem;
  letter-spacing: 0.05em;
  cursor: pointer;
  transition: background 0.15s;
  font-family: inherit;
  font-weight: 500;
}

.btn-submit:hover:not(:disabled) {
  background: #333;
}

.btn-submit:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.auth-footer {
  text-align: center;
  font-size: 0.85rem;
  color: #777;
  margin: 0;
}

.auth-footer a {
  color: #111;
  font-weight: 600;
  text-decoration: none;
}

.auth-footer a:hover {
  text-decoration: underline;
}
</style>