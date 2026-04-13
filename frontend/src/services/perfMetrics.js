export const perfMetrics = {
  marks: new Map(),
  start(name) { this.marks.set(name, performance.now()); },
  end(name) {
    const start = this.marks.get(name);
    if (!start) return null;
    const duration = performance.now() - start;
    this.marks.delete(name);
    return duration;
  }
};
