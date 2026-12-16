<template>
  <div class="statusbar" :class="{ 'nsfw-active': isNsfwActive }">
    <div class="titlebar" @click="expanded = !expanded">
      <div class="titlebar-left">
        <span class="date">{{ store.data.系统.日期 }}</span>
        <span class="period">{{ store.data.系统.时间段 }}</span>
        <span class="location">{{ store.data.系统.当前位置 || '—' }}</span>
        <span v-if="store.data.剧情.主线阶段" class="stage">{{ store.data.剧情.主线阶段 }}</span>
      </div>
      <div class="titlebar-right">
        <span v-if="isNsfwActive" class="nsfw-badge">NSFW</span>
        <span class="toggle">{{ expanded ? '▾' : '▸' }}</span>
      </div>
    </div>

    <div v-if="expanded" class="content">
      <div v-if="isNsfwActive" class="nsfw-panel">
        <div class="nsfw-title">当前场景</div>
        <div class="nsfw-row"><span class="label">女角</span><span class="value">{{ store.data.系统.当前NSFW场景.女角 }}</span></div>
        <div class="nsfw-row"><span class="label">男角</span><span class="value">{{ store.data.系统.当前NSFW场景.男角 }}</span></div>
        <div class="nsfw-row"><span class="label">地点</span><span class="value">{{ store.data.系统.当前NSFW场景.地点 }}</span></div>
        <div class="nsfw-row"><span class="label">行为</span><span class="value">{{ store.data.系统.当前NSFW场景.行为 }}</span></div>
        <div class="nsfw-row"><span class="label">程度</span><span class="value">{{ store.data.系统.当前NSFW场景.程度 }}</span></div>
      </div>

      <div class="females">
        <FemaleCard v-for="(v, name) in store.data.女性" :key="name" :name="name" :data="v" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useLocalStorage } from '@vueuse/core';
import FemaleCard from './components/FemaleCard.vue';
import { useDataStore } from './store';

const store = useDataStore();
const expanded = useLocalStorage('baijiedeshijie:status_expanded', true);

const isNsfwActive = computed(() => store.data.系统.当前NSFW场景.女角 !== '');
</script>

<style lang="scss" scoped>
.statusbar {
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

.nsfw-active {
  border-color: var(--c-danger);
}

.titlebar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  cursor: pointer;
  user-select: none;
  border-bottom: 1px solid var(--c-border);
}

.titlebar-left {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex-wrap: wrap;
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

.stage {
  color: var(--c-accent);
  font-size: 12px;
}

.titlebar-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.nsfw-badge {
  color: #fff;
  background-color: var(--c-danger);
  border-radius: 2px;
  padding: 1px 6px;
  font-size: 11px;
  font-weight: 600;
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

.nsfw-panel {
  border: 1px solid var(--c-danger);
  border-radius: 4px;
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.nsfw-title {
  color: var(--c-danger);
  font-weight: 600;
  font-size: 12px;
  margin-bottom: 2px;
}

.nsfw-row {
  display: flex;
  gap: 8px;
}

.nsfw-row .label {
  color: var(--c-text-muted);
  font-size: 12px;
  flex-shrink: 0;
  width: 2em;
}

.females {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
</style>
