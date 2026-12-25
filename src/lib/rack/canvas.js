import { RackStage } from './stage.js';

export const RackCanvasUtil = {
  init(canvasEl, width, height) {
    const stage = new RackStage(canvasEl);
    stage.resize(width, height);
    return stage;
  }
};
