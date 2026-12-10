<template>
  <div class="char-card">
    <div class="char-head">
      <span class="char-name">{{ name }}</span>
      <span class="char-stage">{{ char.关系阶段 }}</span>
    </div>

    <div class="affection">
      <span class="label">好感度</span>
      <div class="bar">
        <div class="bar-fill" :style="{ width: char.好感度 + '%' }"></div>
      </div>
      <span class="value">{{ char.好感度 }}</span>
    </div>

    <div class="situation">{{ char.当前情况 }}</div>

    <div class="clothes">
      <span class="clothes-item">外衣 {{ char.衣物.外衣 }}</span>
      <span class="clothes-item">内衣 {{ char.衣物.内衣 }}</span>
      <span class="clothes-item">鞋袜 {{ char.衣物.鞋袜 }}</span>
      <span class="clothes-state">{{ char.衣物.状态 }}</span>
    </div>

    <div v-if="name === '夏玄月'" class="endurance">
      <span class="label">快感忍耐度</span>
      <div class="bar bar-accent">
        <div class="bar-fill" :class="{ pulsing: char.快感忍耐度 < 30 }" :style="{ width: char.快感忍耐度 + '%' }"></div>
      </div>
      <span class="value">{{ char.快感忍耐度 }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useDataStore } from '../store';

const props = defineProps<{ name: string }>();
const store = useDataStore();
const char = computed(() => (store.data as Record<string, any>)[props.name]);
</script>

<style lang="scss" scoped>
.char-card {
  background-color: var(--c-surface-2);
  border: 1px solid var(--c-border);
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.char-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}

.char-name {
  font-weight: 600;
  color: var(--c-primary);
}

.char-stage {
  font-size: 11px;
  color: var(--c-text-muted);
}

.affection,
.endurance {
  display: flex;
  align-items: center;
  gap: 7px;
}

.label {
  font-size: 11px;
  color: var(--c-text-muted);
  flex-shrink: 0;
  width: 68px;
}

.bar {
  flex: 1;
  height: 7px;
  background-color: var(--c-border);
  border-radius: 3px;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  background-color: var(--c-primary);
  transition: width 0.4s;
}

.bar-accent .bar-fill {
  background-color: var(--c-accent);
}

.bar-fill.pulsing {
  animation: pulse 1.2s ease-in-out infinite;
}

.value {
  font-size: 12px;
  font-weight: 600;
  flex-shrink: 0;
}

.situation {
  font-size: 12px;
  color: var(--c-text);
}

.clothes {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 10px;
  font-size: 11px;
  color: var(--c-text-muted);
}

.clothes-state {
  color: var(--c-text);
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.35;
  }
}
</style>
