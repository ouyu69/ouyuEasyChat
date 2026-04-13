<script setup>
import { onMounted } from 'vue';
import { useChatStore } from '../stores/chatStore';
import ConversationSidebar from '../components/ConversationSidebar.vue';
import MessageItem from '../components/MessageItem.vue';

const store = useChatStore();

onMounted(async () => {
  await store.loadConversations();
  if (store.activeConversationId) {
    await store.switchConversation(store.activeConversationId);
  }
});
</script>

<template>
  <main class="app-shell">
    <ConversationSidebar
      :conversations="store.conversations"
      :active-id="store.activeConversationId"
      @create="store.createConversation"
      @select="store.switchConversation"
      @delete="store.deleteConversation"
    />

    <section class="panel chat">
      <p v-if="store.error" class="error">{{ store.error }}</p>
      <div class="timeline">
        <MessageItem v-for="m in store.messages" :key="m.id" :message="m" @delete="store.deleteMessage" />
      </div>
      <footer class="composer">
        <textarea v-model="store.input" placeholder="输入你的问题..." />
        <button @click="store.sendMessage">发送</button>
      </footer>
    </section>
  </main>
</template>

<style scoped>
.chat { margin: 12px; padding: 12px; display: flex; flex-direction: column; }
.timeline { flex: 1; overflow: auto; min-height: 60vh; }
.composer { display: flex; gap: 10px; }
textarea { flex: 1; min-height: 64px; border: 1px solid var(--border); border-radius: 10px; padding: 8px; }
button { border: 1px solid var(--primary); background: var(--primary); color: white; border-radius: 10px; padding: 10px 14px; }
.error { color: var(--danger); }
@media (max-width: 900px) { .app-shell { grid-template-columns: 1fr; } }
</style>
