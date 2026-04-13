export const memoryDb = {
  conversations: [],
  messages: [],
  segments: [],
  deletions: []
};

export function nowIso() {
  return new Date().toISOString();
}
