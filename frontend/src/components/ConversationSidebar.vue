<script setup>
import NewConversationButton from './NewConversationButton.vue';

const props = defineProps({
  conversations: { type: Array, required: true },
  activeId: { type: String, default: null }
});

const emit = defineEmits(['create', 'select', 'delete']);
</script>

<template>
  <aside class="panel sidebar">
    <NewConversationButton @create="emit('create')" />
    <ul>
      <li v-for="c in props.conversations" :key="c.id" :class="{ active: c.id === props.activeId }">
        <button @click="emit('select', c.id)">{{ c.title }}</button>
        <button class="danger" @click="emit('delete', c.id)">删</button>
      </li>
    </ul>
  </aside>
</template>

<style scoped>
.sidebar { padding: 12px; }
ul { list-style: none; padding: 0; margin: 12px 0 0; }
li { display: flex; gap: 6px; margin-bottom: 8px; }
li.active button:first-child { border-color: var(--primary); }
button { border: 1px solid var(--border); background: white; border-radius: 8px; padding: 6px 8px; }
.danger { color: var(--danger); }
</style>
