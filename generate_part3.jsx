import fs from 'fs';
import path from 'path';

const ROOT = 'd:/north-vibe';

function writeFile(relPath, content) {
  const fullPath = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trimStart(), 'utf8');
  console.log(`Created: ${relPath}`);
}

// Rack engine files
writeFile('src/lib/rack/math.js', `export const RackMath = {
  clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  },
  lerp(start, end, amt) {
    return (1 - amt) * start + amt * end;
  },
  degToRad(deg) {
    return (deg * Math.PI) / 180;
  },
  radToDeg(rad) {
    return (rad * 180) / Math.PI;
  },
  project3D(x, y, z, fov = 400, cx = 0, cy = 0) {
    const scale = fov / (fov + z);
    return {
      x: x * scale + cx,
      y: y * scale + cy,
      scale,
    };
  }
};
`);

writeFile('src/lib/rack/geometry.js', `export const RackGeometry = {
  createPolygon(points) {
    return points.map(([x, y]) => ({ x, y }));
  },
  rotatePoint(px, py, angleRad, cx = 0, cy = 0) {
    const cos = Math.cos(angleRad);
    const sin = Math.sin(angleRad);
    const dx = px - cx;
    const dy = py - cy;
    return {
      x: cos * dx - sin * dy + cx,
      y: sin * dx + cos * dy + cy,
    };
  }
};
`);

writeFile('src/lib/rack/shapes.js', `export const RackShapes = {
  drawHanger(ctx, x, y, width = 140, hookHeight = 35) {
    ctx.save();
    ctx.strokeStyle = '#c0c0cf';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Hook
    ctx.beginPath();
    ctx.arc(x, y - hookHeight + 12, 10, Math.PI * 0.2, Math.PI * 1.8, false);
    ctx.stroke();

    // Shoulder triangle
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - width / 2, y + 25);
    ctx.lineTo(x + width / 2, y + 25);
    ctx.closePath();
    ctx.stroke();

    ctx.restore();
  },

  drawRail(ctx, width, y) {
    ctx.save();
    // Shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
    ctx.fillRect(0, y + 4, width, 6);

    // Chrome Rail
    const gradient = ctx.createLinearGradient(0, y - 4, 0, y + 4);
    gradient.addColorStop(0, '#555566');
    gradient.addColorStop(0.5, '#ffffff');
    gradient.addColorStop(1, '#222230');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, y - 4, width, 8);
    ctx.restore();
  }
};
`);

writeFile('src/lib/rack/textures.js', `export const RackTextures = {
  applyFabricTexture(ctx, x, y, width, height, patternType = 'ripstop') {
    ctx.save();
    ctx.fillStyle = patternType === 'ripstop' ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.05)';
    const step = 8;
    for (let px = x; px < x + width; px += step) {
      ctx.fillRect(px, y, 1, height);
    }
    for (let py = y; py < y + height; py += step) {
      ctx.fillRect(x, py, width, 1);
    }
    ctx.restore();
  }
};
`);

writeFile('src/lib/rack/prints-a.js', `export const PrintsA = {
  id: 'print-alpha',
  name: 'SPECTRAL MONOGRAM',
  render(ctx, x, y, size = 60) {
    ctx.save();
    ctx.font = \`bold \${size * 0.3}px -apple-system, sans-serif\`;
    ctx.fillStyle = '#00e5ff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('N // V', x, y - 10);
    ctx.font = \`\${size * 0.14}px monospace\`;
    ctx.fillStyle = '#ffffff';
    ctx.fillText('FREQ.04', x, y + 14);
    ctx.restore();
  }
};
`);

writeFile('src/lib/rack/prints-b.js', `export const PrintsB = {
  id: 'print-beta',
  name: 'CYBERNETIC CO-ORDINATES',
  render(ctx, x, y, size = 60) {
    ctx.save();
    ctx.strokeStyle = '#ff2a5f';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x - size * 0.4, y - size * 0.25, size * 0.8, size * 0.5);
    ctx.font = \`\${size * 0.12}px monospace\`;
    ctx.fillStyle = '#ff2a5f';
    ctx.textAlign = 'center';
    ctx.fillText('64.1466° N', x, y - 2);
    ctx.fillText('21.9426° W', x, y + 12);
    ctx.restore();
  }
};
`);

writeFile('src/lib/rack/prints-c.js', `export const PrintsC = {
  id: 'print-gamma',
  name: 'TACTICAL MATRIX',
  render(ctx, x, y, size = 60) {
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 1;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(x + i * 8, y - 15);
      ctx.lineTo(x + i * 8, y + 15);
      ctx.stroke();
    }
    ctx.restore();
  }
};
`);

writeFile('src/lib/rack/prints-d.js', `export const PrintsD = {
  id: 'print-delta',
  name: 'ZERO HORIZON',
  render(ctx, x, y, size = 60) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, size * 0.25, 0, Math.PI * 2);
    ctx.strokeStyle = '#00e5ff';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - size * 0.35, y);
    ctx.lineTo(x + size * 0.35, y);
    ctx.stroke();
    ctx.restore();
  }
};
`);

writeFile('src/lib/rack/designs.js', `import { PrintsA } from './prints-a.js';
import { PrintsB } from './prints-b.js';
import { PrintsC } from './prints-c.js';
import { PrintsD } from './prints-d.js';

export const RackDesigns = {
  prints: [PrintsA, PrintsB, PrintsC, PrintsD],
  getPrint(id) {
    return this.prints.find((p) => p.id === id) || PrintsA;
  }
};
`);

writeFile('src/lib/rack/details.js', `export const RackDetails = {
  drawStitching(ctx, x, y, width, height) {
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 4, y + 4, width - 8, height - 8);
    ctx.restore();
  },
  drawHardware(ctx, x, y) {
    ctx.save();
    ctx.fillStyle = '#c0c0cf';
    ctx.fillRect(x - 3, y - 6, 6, 12);
    ctx.restore();
  }
};
`);

writeFile('src/lib/rack/construction.js', `export const RackConstruction = {
  buildSilhouette(width, height) {
    return {
      shoulderWidth: width,
      bodyWidth: width * 0.85,
      height,
      waistY: height * 0.85,
    };
  }
};
`);

writeFile('src/lib/rack/garment.js', `import { RackShapes } from './shapes.js';
import { RackDesigns } from './designs.js';
import { RackTextures } from './textures.js';
import { RackDetails } from './details.js';

export class RackGarment {
  constructor(item, index, total) {
    this.item = item;
    this.index = index;
    this.total = total;
    this.x = 0;
    this.y = 0;
    this.targetX = 0;
    this.swayAngle = 0;
    this.swaySpeed = 0.002 + Math.random() * 0.002;
    this.print = RackDesigns.getPrint(item.printId);
  }

  update(time, activeIndex) {
    const isSelected = this.index === activeIndex;
    const distance = this.index - activeIndex;
    
    this.targetX = distance * 130;
    this.x += (this.targetX - this.x) * 0.12;

    this.swayAngle = Math.sin(time * this.swaySpeed + this.index) * (isSelected ? 0.08 : 0.03);
  }

  draw(ctx, centerX, railY, isSelected) {
    const posX = centerX + this.x;
    const posY = railY + 20;
    const width = 110;
    const height = 170;

    ctx.save();
    ctx.translate(posX, posY);
    ctx.rotate(this.swayAngle);

    // Hanger
    RackShapes.drawHanger(ctx, 0, 0, 110, 30);

    // Garment Silhouette
    ctx.beginPath();
    ctx.moveTo(-width / 2, 25);
    ctx.lineTo(-width * 0.65, 80); // Sleeve left
    ctx.lineTo(-width * 0.45, 90);
    ctx.lineTo(-width * 0.4, height); // Waist left
    ctx.lineTo(width * 0.4, height);  // Waist right
    ctx.lineTo(width * 0.45, 90);
    ctx.lineTo(width * 0.65, 80);  // Sleeve right
    ctx.lineTo(width / 2, 25);
    ctx.closePath();

    // Body Fill
    ctx.fillStyle = isSelected ? '#15151c' : '#0e0e12';
    ctx.fill();

    // Outer border
    ctx.strokeStyle = isSelected ? '#00e5ff' : 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = isSelected ? 2 : 1;
    ctx.stroke();

    // Texture
    RackTextures.applyFabricTexture(ctx, -width / 2, 25, width, height - 25);

    // Stitching & Details
    RackDetails.drawStitching(ctx, -width * 0.35, 35, width * 0.7, height - 45);

    // Graphic Print
    if (this.print) {
      this.print.render(ctx, 0, 85, 55);
    }

    ctx.restore();
  }
}
`);

writeFile('src/lib/rack/layout.js', `export const RackLayout = {
  calculatePositions(itemsCount, width) {
    const spacing = Math.min(120, width / (itemsCount + 1));
    return Array.from({ length: itemsCount }, (_, i) => ({
      index: i,
      x: (i - itemsCount / 2) * spacing,
    }));
  }
};
`);

writeFile('src/lib/rack/stage.js', `export class RackStage {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
  }

  resize(width, height) {
    this.canvas.width = width * this.dpr;
    this.canvas.height = height * this.dpr;
    this.canvas.style.width = \`\${width}px\`;
    this.canvas.style.height = \`\${height}px\`;
    this.ctx.scale(this.dpr, this.dpr);
  }

  clear(width, height) {
    this.ctx.clearRect(0, 0, width, height);
  }
}
`);

writeFile('src/lib/rack/canvas.js', `import { RackStage } from './stage.js';

export const RackCanvasUtil = {
  init(canvasEl, width, height) {
    const stage = new RackStage(canvasEl);
    stage.resize(width, height);
    return stage;
  }
};
`);

writeFile('src/lib/rack/composite.js', `export const RackComposite = {
  renderScene(ctx, width, height, garments, activeIndex, time) {
    const railY = height * 0.28;
    const centerX = width / 2;

    // Draw Garments from outer to center
    garments.forEach((garment, idx) => {
      garment.update(time, activeIndex);
    });

    // Draw unselected first for proper depth
    garments.forEach((garment, idx) => {
      if (idx !== activeIndex) {
        garment.draw(ctx, centerX, railY, false);
      }
    });

    // Draw active selected garment on top
    if (garments[activeIndex]) {
      garments[activeIndex].draw(ctx, centerX, railY, true);
    }
  }
};
`);

writeFile('src/lib/rack/scene.js', `import { RackShapes } from './shapes.js';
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
`);

// Studio management files
writeFile('src/lib/studio/store.js', `export const studioStore = {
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
`);

writeFile('src/lib/studio/props.js', `export const StudioProps = {
  lighting: {
    ambient: 'rgba(255, 255, 255, 0.05)',
    spotCyan: 'rgba(0, 229, 255, 0.25)',
    spotCrimson: 'rgba(255, 42, 95, 0.15)',
  },
  backdrop: {
    gridColor: 'rgba(255, 255, 255, 0.04)',
    gridSize: 32,
  }
};
`);

writeFile('src/lib/studio/shots.js', `export const StudioShots = {
  FRONT: { zoom: 1, angle: 0, title: 'Direct Front Elevation' },
  ANGLE_45: { zoom: 1.15, angle: 45, title: '45° Isometric Utility' },
  MACRO_DETAIL: { zoom: 1.8, angle: 10, title: 'High-Density Textile Stitch' },
  RACK_WIDE: { zoom: 0.85, angle: 0, title: 'Full Capsule Overview' },
};
`);

writeFile('src/lib/studio/frame.js', `export class StudioFrameTicker {
  constructor(callback) {
    this.callback = callback;
    this.rafId = null;
    this.running = false;
  }

  start() {
    if (this.running) return;
    this.running = true;
    const loop = (time) => {
      if (!this.running) return;
      this.callback(time);
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  stop() {
    this.running = false;
    if (this.rafId) cancelAnimationFrame(this.rafId);
  }
}
`);

writeFile('src/lib/studio/runner.js', `import { StudioFrameTicker } from './frame.js';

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
`);

writeFile('src/lib/studio/studio.js', `import { studioStore } from './store.js';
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
`);

console.log('Part 3 written successfully.');
