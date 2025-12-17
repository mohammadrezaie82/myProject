<template>
  <div class="wrapper"> 
       <h1>افر های اسپانسرینگ</h1>

   <div class="tabs">
  <button
    :class="['tab', tab === 'direct' && 'active']"
    @click="tab = 'direct'"
  >
    مستقیم
  </button>

  <button
    :class="['tab', tab === 'indirect' && 'active']"
    @click="tab = 'indirect'"
  >
    غیرمستقیم
  </button>
</div>

    <IndirectTab v-if="tab === 'indirect'" />
    <DirectTab v-else />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import IndirectTab from './components/IndirectTab.vue'
import DirectTab from './components/DirectTab.vue'

const tab = ref<'direct' | 'indirect'>('indirect')
</script>
<style>
.wrapper {
  max-width: 900px;
  margin: 100px auto;
  display: flex;
  flex-direction: column;
  gap: 24px;
  align-items: center;
}

h1 {
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 16px;
  text-align: center;
}

.tabs {
  display: flex;
  gap: 12px;
}

.tab {
  padding: 8px 18px;
  border-radius: 999px;
  border: 1px solid #e5e7eb;
  background: #fff;
  cursor: pointer;
  font-size: 14px;
  color: #374151;
  transition: all 0.2s ease;
}

.tab.active {
  background: #2563eb;
  color: white;
  border-color: #2563eb;
}


</style>
