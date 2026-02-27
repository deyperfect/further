<script setup>
import { useRouter } from "vue-router";
const router = useRouter();
</script>

<template>
  <section class="hero">
    <div class="hero-inner">
      <p class="hero-label">Further</p>
      <h1 class="hero-title">Your companion into the Further.</h1>
      <p class="hero-desc">
        Further is a suspense-driven movie catalog built for horror and thriller
        enthusiasts who crave the unknown.
      </p>
      <button class="hero-btn" @click="router.push('/movies')">
        Browse Movies
      </button>
    </div>
  </section>
</template>

<style scoped>
.hero {
  min-height: 100vh;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  background: #f7f7f5;
  padding: 6rem 1.5rem 2rem;
}

.hero-inner {
  max-width: 820px;
  width: 100%;
  border-left: 3px solid #111;
  padding-left: 2.5rem;
}

.hero-label {
  font-family: "Syne Mono", serif;
  font-size: 2rem;
  letter-spacing: 0.18em;
  color: #888;
  margin: 0 0 0.75rem;
  font-weight: 500;
}

.hero-title {
  font-size: clamp(2.2rem, 6vw, 4rem);
  font-weight: 700;
  color: #111;
  line-height: 1.1;
  margin: 0 0 1.25rem;
}

.hero-desc {
  font-size: 1.1rem;
  color: #555;
  line-height: 1.75;
  margin: 0 0 2rem;
  max-width: 600px;
}

.hero-btn {
  background: #111;
  color: #fff;
  border: none;
  padding: 0.75rem 1.75rem;
  font-size: 0.85rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  font-family: inherit;
  cursor: pointer;
  transition: background 0.15s;
}

.hero-btn:hover {
  background: #333;
}
</style>