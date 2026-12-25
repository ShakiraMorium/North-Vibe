export const studioStore = {
  listeners: new Set(),
  state: {
    zoom: 1,
    rotation: 0,
    activeGarment: 'nv-01',
    preset: 'front',
  },
  getState() {
    return this.state;
  },
  setState(patch) {
    this.state = { ...this.state, ...patch };
    this.listeners.forEach((fn) => fn(this.state));
  },
  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }
};
