export function logMetric(name, value, meta = {}) {
  console.log(JSON.stringify({ type: 'metric', name, value, meta, at: new Date().toISOString() }));
}

export function logEvent(name, meta = {}) {
  console.log(JSON.stringify({ type: 'event', name, meta, at: new Date().toISOString() }));
}
