<template>
  <div class="grid">
    <CardItem
      v-for="card in cards"
      :key="card.id"
      :card="card"
    />
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useCardsStore } from '../stores/cards'
import CardItem from './CardItem.vue'

const store = useCardsStore()
const { cards } = storeToRefs(store)
</script>

<style scoped>
.grid {
    color: black;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

</style>
