<template>
  <div class="card">
    <h3>{{ card.title }}</h3>
    <p>{{ card.description }}</p>
  </div>
</template>

<script setup lang="ts">
import type { Card } from '../stores/cards'
defineProps<{ card: Card }>()
</script>

<style scoped>

.card {
  padding: 18px;
  border-radius: 16px;
  background: white;
  box-shadow: 0 8px 24px rgba(0,0,0,.06);
}

.card h3 {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 8px;
}

.card p {
  font-size: 13px;
  color: #6b7280;
  line-height: 1.6;
}
</style>
