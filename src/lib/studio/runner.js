import { StudioFrameTicker } from './frame.js';

export class StudioRunner {
  constructor(scene, stageGetter) {
    this.scene = scene;
    this.stageGetter = stageGetter;
    this.ticker = new StudioFrameTicker(this.onFrame.bind(this));
  }

  onFrame(time) {
    const { width, height } = this.stageGetter();
    this.scene.render(width, height, time);
  }

  start() {
    this.ticker.start();
  }

  stop() {
    this.ticker.stop();
  }
}
