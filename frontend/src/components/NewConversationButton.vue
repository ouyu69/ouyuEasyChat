<script setup>
const emit = defineEmits(['create']);
</script>

<template>
  <button class="new-btn" @click="emit('create')">+ 新建会话</button>
</template>

<style scoped>
.new-btn {
  width: 100%;
  padding: 10px;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--panel);
}
</style>
