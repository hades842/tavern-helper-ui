<template>
  <div class="card">
    <div class="titlebar" @click="expanded = !expanded">
      <div class="titlebar-left">
        <span class="region">{{ store.data.世界.当前区域 }}</span>
        <span class="stage">· {{ store.data.世界.剧情阶段 }}</span>
      </div>
      <div class="titlebar-right">
        <span class="role">{{ store.data.玩家.定位 }}</span>
        <span class="toggle">{{ expanded ? '▾' : '▸' }}</span>
      </div>
    </div>

    <div v-if="expanded" class="content">
      <EventGrid />
      <div class="characters">
        <CharacterCard v-for="name in characterNames" :key="name" :name="name" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useLocalStorage } from '@vueuse/core';
import EventGrid from './components/EventGrid.vue';
import CharacterCard from './components/CharacterCard.vue';
import { useDataStore } from './store';

const store = useDataStore();
const expanded = useLocalStorage('jqdjh:status_expanded', true);

const characterNames = ['夏玄月', '祝融金芙', '唐霓', '刀兰花', '南宫玫瑰'];
</script>

<style lang="scss" scoped>
.card {
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
  background-color: var(--c-surface);
  border: 1px solid var(--c-border);
  font-size: 13px;
  line-height: 1.4;
  color: var(--c-text);
  overflow: hidden;
}

.titlebar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  cursor: pointer;
  background-color: var(--c-surface);
  user-select: none;
}

.titlebar-left {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.region {
  font-weight: 600;
  color: var(--c-primary);
}

.stage {
  color: var(--c-text-muted);
}

.titlebar-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.role {
  color: var(--c-text-muted);
  font-size: 12px;
}

.toggle {
  color: var(--c-text-muted);
}

.content {
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.characters {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
</style>
