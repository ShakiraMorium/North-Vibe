import { studioStore } from './store.js';
import { StudioProps } from './props.js';
import { StudioShots } from './shots.js';

export const StudioController = {
  store: studioStore,
  props: StudioProps,
  shots: StudioShots,

  applyPreset(presetKey) {
    const preset = StudioShots[presetKey];
    if (preset) {
      studioStore.setState({
        zoom: preset.zoom,
        rotation: preset.angle,
        preset: presetKey,
      });
    }
  }
};
