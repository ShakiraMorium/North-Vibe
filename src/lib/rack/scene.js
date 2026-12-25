import { RackShapes } from './shapes.js';
import { RackGarment } from './garment.js';
import { RackComposite } from './composite.js';
import { GARMENTS } from '../../constants/garments.js';

export class RackScene {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.garments = GARMENTS.map((item, idx) => new RackGarment(item, idx, GARMENTS.length));
    this.activeIndex = 0;
  }

  setActiveIndex(idx) {
    this.activeIndex = Math.max(0, Math.min(this.garments.length - 1, idx));
  }

  render(width, height, time = 0) {
    this.ctx.clearRect(0, 0, width, height);

    const railY = height * 0.28;
    // Rail
    RackShapes.drawRail(this.ctx, width, railY);

    // Composited garments
    RackComposite.renderScene(this.ctx, width, height, this.garments, this.activeIndex, time);
  }
}
