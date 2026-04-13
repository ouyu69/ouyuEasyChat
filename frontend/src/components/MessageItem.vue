<script setup>
const props = defineProps({ message: { type: Object, required: true } });
const emit = defineEmits(['delete']);
</script>

<template>
  <article class="msg" :class="props.message.role">
    <header>
      <strong>{{ props.message.role === 'user' ? '你' : 'AI' }}</strong>
      <small>{{ props.message.status }}</small>
      <button v-if="props.message.role !== 'system'" @click="emit('delete', props.message.id)">删除</button>
    </header>
    <p>{{ props.message.content || '...' }}</p>
  </article>
</template>

<style scoped>
.msg { border: 1px solid var(--border); border-radius: 12px; padding: 10px; margin-bottom: 8px; background: white; }
.msg.user { border-left: 4px solid var(--primary); }
header { display: flex; gap: 8px; align-items: center; }
button { margin-left: auto; border: 1px solid var(--border); background: transparent; }
</style>
