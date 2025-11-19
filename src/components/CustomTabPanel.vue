<template>
  <div>
    <div class="tabs">
      <button
        v-for="(item, index) in items"
        :key="index"
        :class="{ active: selectedIndex === index }"
        @click="selectedIndex = index"
      >
        <i :class="item.icon"></i> {{ item.title }}
      </button>
    </div>

    <div class="tab-content">
      <slot
        name="item"
        :data="items[selectedIndex]"
      ></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

interface TabItem {
  title: string;
  icon: string;
  component: any;
  on?: Record<string, (payload: any) => void>;
  ref?: any;
}

interface Props {
  items: TabItem[];
  selectedIndex?: number;
}

const props = withDefaults(defineProps<Props>(), {
  selectedIndex: 0,
});

const emit = defineEmits<{
  "update:selectedIndex": [value: number];
}>();

const selectedIndex = computed({
  get: () => props.selectedIndex,
  set: (value: number) => emit("update:selectedIndex", value),
});
</script>

<style scoped>
.tabs {
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
}

.tabs button {
  background: none;
  border: none;
  padding: 10px 20px;
  cursor: pointer;
  font-size: 16px;
  border-bottom: 2px solid transparent;
  transition: border-color 0.3s;
}

.tabs button.active {
  border-bottom-color: #007bff;
  color: #007bff;
}

.tabs button:hover {
  background-color: #f8f9fa;
}

.tab-content {
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 4px;
}
</style>
