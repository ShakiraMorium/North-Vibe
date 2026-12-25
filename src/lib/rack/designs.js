import { PrintsA } from './prints-a.js';
import { PrintsB } from './prints-b.js';
import { PrintsC } from './prints-c.js';
import { PrintsD } from './prints-d.js';

export const RackDesigns = {
  prints: [PrintsA, PrintsB, PrintsC, PrintsD],
  getPrint(id) {
    return this.prints.find((p) => p.id === id) || PrintsA;
  }
};
