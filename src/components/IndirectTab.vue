<template>
  <div class="list">
    <div
      v-for="(card, index) in cards"
      :key="card.id"
      class="card"
      draggable="true"
      @dragstart="onDragStart(index)"
      @dragover.prevent
      @drop="onDrop(index)"
    >
      <h3>{{ card.title }}</h3>
      <p>{{ card.description }}</p>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useCardsStore } from '../stores/cards'

const store = useCardsStore()
const { cards } = storeToRefs(store)

const draggedIndex = ref<number | null>(null)

const onDragStart = (index: number) => {
  draggedIndex.value = index
}

const onDrop = (targetIndex: number) => {
  if (draggedIndex.value === null) return

  const updated = [...cards.value]
  const [moved] = updated.splice(draggedIndex.value, 1)
  updated.splice(targetIndex, 0, moved)

  store.updateOrder(updated)
  draggedIndex.value = null
}
</script>
<style scoped>
.list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.card {
  padding: 18px;
  border-radius: 16px;
  background: white;
  box-shadow: 0 8px 24px rgba(0,0,0,.06);
  cursor: pointer;
}

.card h3 {
    color:black;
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
