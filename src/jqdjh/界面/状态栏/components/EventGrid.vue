<template>
  <div class="event-section">
    <div class="section-head">关键事件</div>
    <div class="event-grid">
      <div v-for="(status, name) in store.data.关键事件" :key="name" class="event-item" :class="statusClass(status)">
        <span class="event-name">{{ name }}</span>
        <span class="event-status">{{ status }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useDataStore } from '../store';

const store = useDataStore();

function statusClass(status: string) {
  if (status === '已发生') return 'happened';
  if (status === '被阻止') return 'blocked';
  return 'pending';
}
</script>

<style lang="scss" scoped>
.event-section {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.section-head {
  font-size: 12px;
  color: var(--c-text-muted);
  border-bottom: 1px solid var(--c-border);
  padding-bottom: 3px;
}

.event-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
  gap: 5px;
}

.event-item {
  display: flex;
  flex-direction: column;
  gap: 1px;
  padding: 5px 7px;
  background-color: var(--c-surface-2);
  border-left: 2px solid var(--c-muted);
}

.event-item.happened {
  border-left-color: var(--c-accent);
}

.event-item.blocked {
  border-left-color: var(--c-danger);
}

.event-name {
  font-size: 11px;
  color: var(--c-text-muted);
}

.event-status {
  font-size: 11px;
  font-weight: 600;
}

.event-item.happened .event-status {
  color: var(--c-accent);
}

.event-item.blocked .event-status {
  color: var(--c-danger);
}
</style>
