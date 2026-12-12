<template>
  <div class="card">
    <div class="titlebar" @click="expanded = !expanded">
      <div class="titlebar-left">
        <span class="date">{{ store.data.系统.当前日期 }}</span>
        <span class="period">{{ store.data.系统.当前时间段 }}</span>
        <span class="location">{{ store.data.系统.当前位置 }}</span>
      </div>
      <div class="titlebar-right">
        <span class="squad-count">{{ squadCount }} 名战姬</span>
        <span class="toggle">{{ expanded ? '▾' : '▸' }}</span>
      </div>
    </div>

    <div v-if="expanded" class="content">
      <div class="missions">
        <div class="mission">
          <span class="label">主要任务</span>
          <span class="value">{{ store.data.系统.主要任务 || '待分配' }}</span>
        </div>
        <div class="mission">
          <span class="label">次要任务</span>
          <span class="value">{{ store.data.系统.次要任务 || '无' }}</span>
        </div>
      </div>

      <div class="characters">
        <CharacterCard v-for="(v, name) in store.data.战姬" :key="name" :name="name" :data="v" />
        <div v-if="Object.keys(store.data.战姬).length === 0" class="empty">小队还没有战姬</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useLocalStorage } from '@vueuse/core';
import CharacterCard from './components/CharacterCard.vue';
import { useDataStore } from './store';

const store = useDataStore();
const expanded = useLocalStorage('jijia:status_expanded', true);

const squadCount = computed(() => Object.values(store.data.战姬).filter((v) => v.是否在小队).length);
</script>

<style lang="scss" scoped>
.card {
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
  background-color: var(--c-surface);
  border: 1px solid var(--c-border);
  border-radius: 4px;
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
  border-bottom: 1px solid var(--c-border);
}

.titlebar-left {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.date {
  font-weight: 600;
  color: var(--c-primary);
}

.period {
  color: var(--c-text-muted);
}

.location {
  color: var(--c-text-muted);
}

.titlebar-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.squad-count {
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
  gap: 12px;
}

.missions {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.mission {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.mission .label {
  color: var(--c-text-muted);
  font-size: 12px;
  flex-shrink: 0;
}

.mission .value {
  color: var(--c-text);
}

.characters {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.empty {
  color: var(--c-text-muted);
  text-align: center;
  padding: 16px 0;
}
</style>
