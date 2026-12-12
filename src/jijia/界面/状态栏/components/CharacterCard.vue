<template>
  <div class="char-card" :class="{ 'in-squad': data.是否在小队 }">
    <div class="char-head">
      <span class="name">{{ name }}</span>
      <span v-if="data.机甲代号" class="code">「{{ data.机甲代号 }}」</span>
      <span class="rank">{{ data.等级 }}</span>
      <span v-if="data.是否在小队" class="squad-badge">小队</span>
    </div>
    <div class="char-body">
      <div class="stat">
        <span class="label">榜内名次</span>
        <span class="value rank-value">第 {{ data.榜内名次 }} 名</span>
      </div>
      <div class="stat stat-bar">
        <span class="label">好感度</span>
        <div class="bar">
          <div class="bar-fill" :style="{ width: data.好感度 + '%' }"></div>
        </div>
        <span class="value">{{ data.好感度 }}</span>
      </div>
      <div class="stat">
        <span class="label">状态</span>
        <span class="state" :class="stateClass">{{ data.状态 }}</span>
      </div>
    </div>
    <div class="char-meta">
      <span class="meta"><span class="label">框架</span>{{ data.框架类型 || '—' }}</span>
      <span class="meta"><span class="label">武器</span>{{ data.武器类型 || '—' }}</span>
      <span v-if="data.作战风格" class="meta"><span class="label">风格</span>{{ data.作战风格 }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  name: string;
  data: {
    等级: string;
    榜内名次: number;
    好感度: number;
    状态: string;
    是否在小队: boolean;
    机甲代号: string;
    框架类型: string;
    武器类型: string;
    作战风格: string;
  };
}>();

const stateClass = computed(() => {
  switch (props.data.状态) {
    case '欲虫侵蚀':
      return 'state-danger';
    case '受伤':
      return 'state-warning';
    case '厄洛斯影响':
      return 'state-accent';
    case '疲惫':
      return 'state-muted';
    default:
      return '';
  }
});
</script>

<style lang="scss" scoped>
.char-card {
  background-color: var(--c-surface-2);
  border: 1px solid var(--c-border);
  border-radius: 4px;
  padding: 8px 10px;
}

.char-card.in-squad {
  border-color: var(--c-primary);
}

.char-head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}

.name {
  font-weight: 600;
  color: var(--c-text);
}

.code {
  color: var(--c-accent);
}

.rank {
  font-size: 11px;
  padding: 1px 6px;
  border: 1px solid var(--c-primary);
  border-radius: 3px;
  color: var(--c-primary);
}

.squad-badge {
  font-size: 11px;
  padding: 1px 6px;
  border-radius: 3px;
  background-color: var(--c-primary);
  color: #0b0e12;
}

.char-body {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.stat {
  display: flex;
  align-items: center;
  gap: 6px;
}

.stat .label {
  color: var(--c-text-muted);
  font-size: 12px;
}

.rank-value {
  color: var(--c-primary);
  font-weight: 600;
}

.stat-bar {
  flex: 1;
  min-width: 140px;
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
  background-color: var(--c-accent);
  transition: width 0.3s;
}

.state {
  font-size: 12px;
  padding: 1px 6px;
  border-radius: 3px;
  color: var(--c-text);
}

.state-danger {
  color: var(--c-danger);
  border: 1px solid var(--c-danger);
}

.state-warning {
  color: var(--c-warning);
  border: 1px solid var(--c-warning);
}

.state-accent {
  color: var(--c-accent);
  border: 1px solid var(--c-accent);
}

.state-muted {
  color: var(--c-text-muted);
  border: 1px solid var(--c-text-muted);
}

.char-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 6px;
  padding-top: 6px;
  border-top: 1px solid var(--c-border);
}

.meta {
  font-size: 12px;
  color: var(--c-text);
}

.meta .label {
  color: var(--c-text-muted);
  margin-right: 4px;
}
</style>
