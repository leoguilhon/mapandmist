import { SHAPES, SOFT, SYMBOL_SIDE, type SymbolName } from './shapes.js';

/** A symbol as a picture, for where there is no SVG. */
export function paintSymbol(name: SymbolName, side: number, color: string): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = side;
  canvas.height = side;
  const context = canvas.getContext('2d');
  if (!context) return canvas;
  const middle = SYMBOL_SIDE / 2;
  context.scale(side / SYMBOL_SIDE, side / SYMBOL_SIDE);
  context.fillStyle = color;
  context.strokeStyle = color;
  context.lineCap = 'round';
  context.lineJoin = 'round';
  for (const { d, soft, line, turn } of SHAPES[name]) {
    context.save();
    context.globalAlpha = soft ? SOFT : 1;
    if (turn) {
      context.translate(middle, middle);
      context.rotate((turn * Math.PI) / 180);
      context.translate(-middle, -middle);
    }
    const path = new Path2D(d);
    if (line) {
      context.lineWidth = line;
      context.stroke(path);
    } else {
      context.fill(path, 'evenodd');
    }
    context.restore();
  }
  return canvas;
}
