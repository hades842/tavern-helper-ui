<template>
  <div class="female-card">
    <div class="female-header">
      <span class="name">{{ name }}</span>
      <span class="relation" :class="relationClass">{{ data.关系进度 }}</span>
    </div>
    <div class="bars">
      <div class="bar-row">
        <span class="bar-label">沉沦</span>
        <div class="bar"><div class="bar-fill bar-accent" :style="{ width: data.沉沦度 + '%' }"></div></div>
        <span class="bar-value">{{ data.沉沦度 }}</span>
      </div>
      <div class="bar-row">
        <span class="bar-label">好感</span>
        <div class="bar"><div class="bar-fill bar-primary" :style="{ width: data.好感度 + '%' }"></div></div>
        <span class="bar-value">{{ data.好感度 }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  name: string;
  data: {
    沉沦度: number;
    关系进度: string;
    好感度: number;
  };
}>();

const relationClass = computed(() => {
  const r = props.data.关系进度;
  if (r === '沉沦') return 'relation-deep';
  if (r === '亲密' || r === '暧昧') return 'relation-mid';
  return 'relation-low';
});
</script>

<style lang="scss" scoped>
.female-card {
  border: 1px solid var(--c-border);
  border-radius: 4px;
  padding: 6px 8px;
}

.female-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.name {
  font-weight: 600;
  color: var(--c-primary);
}

.relation {
  font-size: 11px;
  padding: 0 4px;
  border-radius: 2px;
}

.relation-low {
  color: var(--c-text-muted);
}

.relation-mid {
  color: var(--c-accent);
}

.relation-deep {
  color: #fff;
  background-color: var(--c-accent);
}

.bars {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.bar-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.bar-label {
  color: var(--c-text-muted);
  font-size: 11px;
  flex-shrink: 0;
  width: 2em;
}

.bar {
  flex: 1;
  height: 6px;
  background-color: var(--c-border);
  border-radius: 3px;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  border-radius: 3px;
  transition: width 0.3s;
}

.bar-accent {
  background-color: var(--c-accent);
}

.bar-primary {
  background-color: var(--c-primary);
}

.bar-value {
  font-size: 11px;
  color: var(--c-text);
  width: 2em;
  text-align: right;
  flex-shrink: 0;
}
</style>
