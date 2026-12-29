import {
  areBeside,
  keepOnMap,
  snapToGrid,
  type Board,
  type Fog,
  type FogArea,
  type Grid,
  type MoveMessage,
  type Scene,
  type StoryPlace,
  type Token,
  type TokenMoved,
  type TokenSymbol,
} from '@app/shared';
import {
  Application,
  CanvasSource,
  Container,
  Graphics,
  ImageSource,
  Sprite,
  Text,
  Texture,
  type TextStyleOptions,
} from 'pixi.js';
import { api } from '../api.js';
import { copy } from '../copy.js';
import { paintSymbol } from '../symbols/paint-symbol.js';
import { isSurprise } from './player-view.js';
import {
  boxBetween,
  fit,
  gridFromBox,
  keepInSight,
  outlineOf,
  squaresBetween,
  squaresInReach,
  toMap,
  zoomAt,
  type Camera,
  type Point,
  type Size,
} from './geometry.js';

const FONT = "'Hanken Grotesk Variable', system-ui, sans-serif";
const INK = 0x0f1418;
const RAISED = 0x232d31;
const TEXT = 0xf3eee2;
/** Symbols are painted once, large enough for the largest token zoomed in. */
const SYMBOL_COLOR = '#f3eee2';
const SYMBOL_PIXELS = 512;
const HIGHLIGHT = 0x74c9cb;
/** The token whose turn it is. */
const TURN = 0xf2cc62;
/** How hurt a token is: hardly, badly, and almost down. */
const HEALTHY = 0x83d39c;
const BLOODIED = 0xf2cc62;
const DYING = 0xee6a62;
/** The fog as the game master sees it, over the map it hides from the players. */
const FOG = '#0d1128';
const FOG_ALPHA = 0.62;
/** Longest side of the picture the fog is drawn on. */
const FOG_SIDE = 2048;
const PIN = 0xbfd07c;
/** Pins follow the squares between these sizes, from the middle to the edge on screen. */
const PIN_MIN = 9;
const PIN_MAX = 15;
/** How wide a square is on screen at least when a place is shown. */
const PLACE_SQUARE = 44;

/** Pixels the pointer may wander during a click. */
const CLICK_SLOP = 5;
/** Fingers need a larger target than the smallest tokens are. */
const TOUCH_RADIUS = 22;
const SEND_EVERY_MS = 50;
/** Names are shown on tokens at least this wide on screen. */
const NAME_FROM = 34;
/** Grids finer than this on screen would cover the map. */
const GRID_FROM = 5;
const HIDDEN_ALPHA = 0.5;
/** How long the next picture of a map may take to follow one that is gone. */
const NEXT_PICTURE_MS = 2000;
/** Screen pixels between the points of a free outline, and how exact it is kept. */
const OUTLINE_STEP = 3;
const OUTLINE_TOLERANCE = 1.5;

/** What a drag does to the fog. */
export interface FogTool {
  readonly reveals: boolean;
  readonly shape: 'rectangle' | 'outline';
}

export interface BoardListener {
  readonly onSelect: (tokenId: string | null) => void;
  readonly onMove: (move: MoveMessage) => void;
  readonly onAligned: (grid: Pick<Grid, 'size' | 'offsetX' | 'offsetY'>) => void;
  readonly onMap: (state: 'loading' | 'ready' | 'failed') => void;
  readonly onFog: (area: FogArea) => void;
  readonly onPin: (pinId: string) => void;
  readonly onPinMoved: (pinId: string, place: StoryPlace) => void;
}

/** A page of the story on a map, for the game master. */
export interface Pin extends StoryPlace {
  readonly id: string;
  readonly label: string;
  readonly title: string;
  readonly isOpen: boolean;
}

/** A pin on screen. */
interface PinPiece {
  pin: Pin;
  /** Its middle in squares, in the hand or where it belongs. */
  at: Point;
  readonly body: Container;
  look: string;
}

/** A token on screen. Positions are in squares. */
interface Piece {
  token: Token;
  /** Where it belongs. */
  target: Point;
  /** Where it is drawn, on its way to the target. */
  shown: Point;
  readonly body: Container;
  readonly name: Text;
  /** Its last picture, which stays until the next one is here. */
  face: Texture | undefined;
  /** What the body was drawn from, to redraw it only when that changes. */
  look: string;
}

type Gesture =
  | {
      readonly kind: 'press';
      readonly start: Point;
      /** What is there, the one on top first. */
      readonly tokenIds: readonly string[];
      readonly pinId: string | null;
    }
  | { readonly kind: 'pan'; last: Point }
  | { readonly kind: 'drag'; readonly tokenId: string; readonly grab: Point; free: boolean }
  | { readonly kind: 'pin'; readonly pinId: string; readonly grab: Point }
  | { readonly kind: 'pinch'; center: Point; distance: number }
  | { readonly kind: 'align'; readonly start: Point; end: Point }
  | {
      readonly kind: 'fog';
      readonly tool: FogTool;
      /** Every point of the drag, in map pixels. */
      readonly points: Point[];
      free: boolean;
    };

/** Where something may go that comes from elsewhere on the page. */
interface Reach {
  /** The tokens it stays beside; undefined for anywhere. */
  readonly beside: readonly string[] | undefined;
  /** Whether a token takes it; undefined for one that has nothing to do with it. */
  readonly takes: (token: Token) => boolean | undefined;
}

/** The place where it would land, or the token it is held over. */
export type Landing =
  { readonly place: Point } | { readonly token: Token; readonly takes: boolean };

interface Carried extends Reach {
  readonly landing?: Landing | undefined;
}

/**
 * Draws the board with PixiJS and turns pointer, wheel and keys into moves. It
 * keeps the positions of the tokens itself: a move changes many times a second
 * and nothing else on the page depends on it.
 */
export class BoardView {
  private listener: BoardListener | undefined;
  private app: Application | undefined;
  private host: HTMLElement | undefined;

  private scene: Scene | undefined;
  /** The grid being edited, shown instead of the scene's. */
  private draftGrid: Grid | undefined;
  private readonly pieces = new Map<string, Piece>();
  private selected: string | null = null;
  private canMove: (token: Token) => boolean = () => false;
  private aligning = false;
  private fogTool: FogTool | undefined;
  /** Areas drawn here that the server did not confirm yet. */
  private fogDrafts: FogArea[] = [];
  private turn: string | null = null;
  /** The game master sees only what the players do, and the pins. */
  private asPlayer = false;
  /** What is left of the hit points of each token, from 0 to 1. */
  private health: ReadonlyMap<string, number> = new Map();

  private camera: Camera = { x: 0, y: 0, zoom: 1 };
  private screen: Size = { width: 1, height: 1 };
  private readonly pointers = new Map<number, Point>();
  private gesture: Gesture | undefined;
  /** What comes from elsewhere on the page, and where it would land. */
  private carried: Carried | undefined;
  private lastSent = 0;
  private frame = 0;
  private lastFrame = 0;

  private readonly world = new Container();
  private readonly map = new Sprite(Texture.EMPTY);
  private readonly gridLines = new Graphics();
  private readonly landing = new Graphics();
  /** Creatures stand on what lies there. */
  private readonly items = new Container();
  private readonly tokens = new Container();
  private readonly names = new Container();
  private readonly pins = new Container();
  private readonly pinPieces = new Map<string, PinPiece>();
  /** A place to show as soon as its scene is on screen. */
  private awaited: { readonly place: StoryPlace; readonly covered: number } | undefined;
  private readonly fog = new Sprite(Texture.EMPTY);
  /** What the fog was drawn from, to draw it again only when that changes. */
  private fogDrawn: Fog | null = null;
  private readonly box = new Graphics();
  private mapId: string | undefined;
  private mapSceneId: string | undefined;
  /** Pictures of tokens by image id; shared by copies of a token. */
  private readonly faces = new Map<string, Texture | 'loading'>();
  private readonly symbols = new Map<TokenSymbol, Texture>();

  constructor() {
    this.fog.alpha = FOG_ALPHA;
    const { map, gridLines, landing, items, tokens, fog, box } = this;
    this.world.addChild(map, gridLines, landing, items, tokens, fog, box);
  }

  listen(listener: BoardListener): () => void {
    this.listener = listener;
    return () => {
      if (this.listener === listener) this.listener = undefined;
    };
  }

  /** Puts the board on the page. Returns how to take it away. */
  attach(host: HTMLElement): () => void {
    const app = new Application();
    const events = new AbortController();
    this.host = host;
    const ready = Promise.all([
      app.init({
        preference: 'webgl',
        antialias: true,
        autoDensity: true,
        autoStart: false,
        backgroundAlpha: 0,
        resolution: Math.min(2, window.devicePixelRatio),
        width: host.clientWidth,
        height: host.clientHeight,
      }),
      // Pixi draws text once, so the font must be there before.
      document.fonts.load(`700 32px ${FONT}`).catch(() => undefined),
    ]);
    const resizing = new ResizeObserver(() => this.resize());

    void ready.then(
      () => {
        if (events.signal.aborted) return app.destroy(true);
        this.app = app;
        app.stage.addChild(this.world, this.names, this.pins);
        host.append(app.canvas);
        resizing.observe(host);
        this.handleInput(host, events.signal);
        this.resize();
        if (this.scene) this.reset();
      },
      () => {
        if (!events.signal.aborted) this.listener?.onMap('failed');
      },
    );

    return () => {
      events.abort();
      resizing.disconnect();
      cancelAnimationFrame(this.frame);
      this.frame = 0;
      this.gesture = undefined;
      this.pointers.clear();
      if (this.app === app) {
        this.app = undefined;
        app.stage.removeChildren();
        app.canvas.remove();
        app.destroy();
      }
    };
  }

  setBoard(board: Board | null): void {
    const sameScene = board?.scene.id === this.scene?.id;
    // Another picture of the same map may have another size.
    const firstLook =
      !sameScene ||
      board?.scene.width !== this.scene?.width ||
      board?.scene.height !== this.scene?.height;
    this.scene = board?.scene;
    this.draftGrid = sameScene ? this.draftGrid : undefined;
    this.fogDrafts = [];
    // What lies in something else shows only in the list of what is there.
    const tokens = board?.tokens.filter(({ insideId }) => insideId === null) ?? [];
    const kept = new Set(tokens.map(({ id }) => id));
    for (const [id, piece] of this.pieces) {
      if (!sameScene || !kept.has(id)) this.removePiece(id, piece);
    }
    tokens.forEach((token) => {
      // Boards list tokens in drawing order.
      this.layerOf(token).addChild(this.placeToken(token).body);
    });
    if (this.gesture?.kind === 'drag' && !this.pieces.has(this.gesture.tokenId)) {
      this.gesture = undefined;
    }
    this.loadMap();
    this.drawFog();
    if (firstLook) this.reset();
    if (this.awaited && this.awaited.place.sceneId === this.scene?.id) this.showAwaited();
    this.requestFrame();
  }

  /** Someone moved a token, or the server confirmed a move from here. */
  moveToken({ id, x, y }: TokenMoved): void {
    const piece = this.pieces.get(id);
    // In the hand, the token follows the pointer.
    if (!piece || (this.gesture?.kind === 'drag' && this.gesture.tokenId === id)) return;
    piece.target = { x, y };
    this.requestFrame();
  }

  /** A token changed or came into sight, or went out of it. */
  setToken(id: string, token: Token | null): void {
    const piece = this.pieces.get(id);
    if (token?.insideId === null) this.placeToken(token);
    else if (piece) this.removePiece(id, piece);
    if (!token && this.gesture?.kind === 'drag' && this.gesture.tokenId === id) {
      this.gesture = undefined;
    }
    this.requestFrame();
  }

  /** The pins of every scene; the one on screen shows its own. */
  setPins(pins: readonly Pin[]): void {
    const kept = new Set(pins.map(({ id }) => id));
    for (const [id, piece] of this.pinPieces) {
      if (kept.has(id)) continue;
      piece.body.destroy({ children: true });
      this.pinPieces.delete(id);
    }
    for (const pin of pins) {
      const known = this.pinPieces.get(pin.id);
      const piece = known ?? { pin, at: pin, body: new Container(), look: '' };
      piece.pin = pin;
      if (this.gesture?.kind !== 'pin' || this.gesture.pinId !== pin.id) piece.at = pin;
      if (!known) this.pinPieces.set(pin.id, piece);
      this.pins.addChild(piece.body);
    }
    this.requestFrame();
  }

  /** Puts the pins back where they belong, after a move that was not accepted. */
  returnPins(): void {
    for (const piece of this.pinPieces.values()) piece.at = piece.pin;
    this.requestFrame();
  }

  /** Marks the token whose turn it is. */
  setTurn(tokenId: string | null): void {
    this.turn = tokenId;
    this.requestFrame();
  }

  /** Draws a bar on the tokens whose hit points are known here. */
  setHealth(health: ReadonlyMap<string, number>): void {
    this.health = health;
    this.requestFrame();
  }

  setSelected(tokenId: string | null): void {
    this.selected = tokenId;
    this.requestFrame();
  }

  setCanMove(canMove: (token: Token) => boolean): void {
    this.canMove = canMove;
    const held = this.gesture?.kind === 'drag' && this.pieces.get(this.gesture.tokenId);
    if (held && !canMove(held.token)) this.gesture = undefined;
    this.requestFrame();
  }

  /** Keeps from the game master too what the fog covers and what is hidden. */
  setAsPlayer(asPlayer: boolean): void {
    this.asPlayer = asPlayer;
    this.fog.alpha = asPlayer ? 1 : FOG_ALPHA;
    this.requestFrame();
  }

  setDraftGrid(grid: Grid | undefined): void {
    this.draftGrid = grid;
    this.requestFrame();
  }

  /** Tries again after the map failed. */
  retry(): void {
    if (this.app) this.loadMap();
    // The drawing itself did not start, which only a new page can repeat.
    else window.location.reload();
  }

  /** While aligning, a drag draws a box around squares of the map. */
  setAligning(aligning: boolean): void {
    this.aligning = aligning;
    this.gesture = undefined;
    this.requestFrame();
  }

  /** With a tool, a drag reveals or covers part of the map. */
  setFogTool(tool: FogTool | undefined): void {
    this.fogTool = tool;
    this.gesture = undefined;
    this.requestFrame();
  }

  /** Takes away what was drawn here but not accepted. */
  dropFogDrafts(): void {
    this.fogDrafts = [];
    this.requestFrame();
  }

  zoomBy(factor: number): void {
    this.zoom({ x: this.screen.width / 2, y: this.screen.height / 2 }, factor);
  }

  /** Shows the whole map. */
  reset(): void {
    if (!this.scene) return;
    this.camera = fit(this.scene, this.screen);
    this.requestFrame();
  }

  /** Brings a token to the middle of the screen, or of what is not covered on its left. */
  center(tokenId: string, covered = 0): void {
    const piece = this.pieces.get(tokenId);
    if (!piece) return;
    const { x, y } = this.middleOf(piece.target, piece.token);
    const { zoom } = this.camera;
    this.setCamera({
      zoom,
      x: this.middle(covered).x - x * zoom,
      y: this.middle(covered).y - y * zoom,
    });
  }

  /** Does so only when a token is out of sight, or its squares are narrower than this. */
  bringIntoSight(tokenId: string, covered = 0, square = 0): void {
    const piece = this.pieces.get(tokenId);
    const { camera, grid, screen } = this;
    if (!piece || !grid) return;
    const zoom = Math.max(camera.zoom, square / grid.size);
    const { x, y } = this.middleOf(piece.target, piece.token);
    // The token and what is around it.
    const around = (piece.token.size / 2 + 1) * grid.size * zoom;
    const isWithin = (position: number, from: number, to: number) =>
      position - around >= from && position + around <= to;
    const isSeen =
      isWithin(x * zoom + camera.x, covered, screen.width) &&
      isWithin(y * zoom + camera.y, 0, screen.height);
    if (isSeen && zoom === camera.zoom) return;
    const middle = this.middle(covered);
    this.setCamera({ zoom, x: middle.x - x * zoom, y: middle.y - y * zoom });
  }

  /** Shows where something from elsewhere on the page may land. */
  startCarrying(reach: Reach): void {
    this.carried = reach;
    this.requestFrame();
  }

  /** Marks where it would land at a point of the window, if it can. */
  carryTo(point: Point, free: boolean): Landing | undefined {
    const { carried, host, scene } = this;
    if (!carried || !host || !scene) return undefined;
    const isOver = host.contains(document.elementFromPoint(point.x, point.y));
    const { left, top } = host.getBoundingClientRect();
    const at = this.toSquares({ x: point.x - left, y: point.y - top });
    const landing = isOver
      ? (this.takerAt(at, carried) ?? this.placeAt(at, free, carried, scene))
      : undefined;
    this.carried = { ...carried, landing };
    this.requestFrame();
    return landing;
  }

  /** The token there that has to do with what is carried: whoever stands on a chest first. */
  private takerAt({ x, y }: Point, { beside, takes }: Carried): Landing | undefined {
    const found = [...this.pieces.values()].flatMap((piece) => {
      const { target, token } = piece;
      const isOver = [x - target.x, y - target.y].every((from) => from >= 0 && from < token.size);
      const taken = isOver ? takes(token) : undefined;
      if (taken === undefined || !this.isInReach(beside, target, token.size)) return [];
      return [{ token, takes: taken }];
    });
    return found.findLast(({ token }) => !isItem(token)) ?? found.at(-1);
  }

  private placeAt(at: Point, free: boolean, { beside }: Carried, scene: Scene) {
    const middle = { x: at.x - 0.5, y: at.y - 0.5 };
    const place = free ? middle : { x: snapToGrid(middle.x, 1), y: snapToGrid(middle.y, 1) };
    const kept = keepOnMap(scene, 1, place);
    const isOnMap = kept.x === place.x && kept.y === place.y;
    return isOnMap && this.isInReach(beside, place, 1) ? { place } : undefined;
  }

  private isInReach(beside: Carried['beside'], place: Point, size: Token['size']): boolean {
    if (!beside) return true;
    return beside.some((id) => {
      const piece = this.pieces.get(id);
      return piece && areBeside({ ...piece.target, size: piece.token.size }, { ...place, size });
    });
  }

  stopCarrying(): void {
    this.carried = undefined;
    this.requestFrame();
  }

  /** Brings a place to the middle in the same way, once its scene is on screen. */
  showPlace(place: StoryPlace, covered = 0): void {
    this.awaited = { place, covered };
    if (this.scene?.id === place.sceneId) this.showAwaited();
  }

  private showAwaited(): void {
    const { awaited, grid } = this;
    this.awaited = undefined;
    if (!awaited || !grid) return;
    const { x, y } = this.toMapPixels(awaited.place);
    const zoom = Math.max(this.camera.zoom, PLACE_SQUARE / grid.size);
    const middle = this.middle(awaited.covered);
    this.setCamera({ zoom, x: middle.x - x * zoom, y: middle.y - y * zoom });
  }

  /** The square there, where a new token appears. */
  middleSquare(covered = 0): Point {
    const { grid } = this;
    if (!grid) return { x: 0, y: 0 };
    const { x, y } = toMap(this.camera, this.middle(covered));
    return {
      x: Math.floor((x - grid.offsetX) / grid.size),
      y: Math.floor((y - grid.offsetY) / grid.size),
    };
  }

  private middle(covered: number): Point {
    const { width, height } = this.screen;
    return { x: (Math.min(covered, width) + width) / 2, y: height / 2 };
  }

  // Model

  private get grid(): Grid | undefined {
    return this.draftGrid ?? this.scene?.grid;
  }

  private placeToken(token: Token): Piece {
    const position = { x: token.x, y: token.y };
    const known = this.pieces.get(token.id);
    if (known) {
      known.token = token;
      if (this.gesture?.kind !== 'drag' || this.gesture.tokenId !== token.id) {
        known.target = position;
      }
      return known;
    }
    const piece: Piece = {
      token,
      target: position,
      shown: position,
      body: new Container(),
      name: new Text({ text: '', style: NAME_STYLE, resolution: 2, anchor: { x: 0.5, y: 0 } }),
      face: undefined,
      look: '',
    };
    this.pieces.set(token.id, piece);
    this.layerOf(token).addChild(piece.body);
    this.names.addChild(piece.name);
    return piece;
  }

  private isKept({ token, target }: Piece): boolean {
    return this.asPlayer && !!this.scene && isSurprise(this.scene, { ...token, ...target });
  }

  private layerOf(token: Token): Container {
    return isItem(token) ? this.items : this.tokens;
  }

  private removePiece(id: string, { body, name }: Piece): void {
    body.destroy({ children: true });
    name.destroy();
    this.pieces.delete(id);
  }

  /** The center of a token, in map pixels. */
  private middleOf({ x, y }: Point, { size }: Token): Point {
    const grid = this.grid!;
    return {
      x: grid.offsetX + (x + size / 2) * grid.size,
      y: grid.offsetY + (y + size / 2) * grid.size,
    };
  }

  private toMapPixels({ x, y }: Point): Point {
    const grid = this.grid!;
    return { x: grid.offsetX + x * grid.size, y: grid.offsetY + y * grid.size };
  }

  // Pictures

  private loadMap(): void {
    const imageId = this.scene?.imageId;
    if (imageId === this.mapId) return;
    this.mapId = imageId;
    // With fog, a scene changes its picture; the last one stays until the next is here.
    if (this.scene?.id !== this.mapSceneId) {
      this.mapSceneId = this.scene?.id;
      this.showMap(Texture.EMPTY);
      if (imageId) this.listener?.onMap('loading');
    }
    if (!imageId) return;
    loadPicture(imageId).then(
      (texture) => {
        if (this.mapId !== imageId) return texture.destroy(true);
        this.showMap(texture);
        this.listener?.onMap('ready');
        this.requestFrame();
      },
      () => {
        const giveUp = () => {
          if (this.mapId !== imageId) return;
          // Another board of the same scene tries again.
          this.mapId = undefined;
          this.listener?.onMap('failed');
        };
        // While the fog changes fast, this picture may be gone and the next on its way.
        setTimeout(giveUp, this.map.texture === Texture.EMPTY ? 0 : NEXT_PICTURE_MS);
      },
    );
  }

  private showMap(texture: Texture): void {
    const last = this.map.texture;
    this.map.texture = texture;
    last.destroy(true);
  }

  /** Draws the fog as a picture, where covering and revealing are simple. */
  private drawFog(): void {
    const { scene } = this;
    const fog = scene?.fog ?? null;
    if (fog === this.fogDrawn) return;
    this.fogDrawn = fog;
    const last = this.fog.texture;
    this.fog.texture = scene && fog ? fogPicture(scene, fog) : Texture.EMPTY;
    last.destroy(true);
  }

  private faceOf({ imageId }: Token): Texture | undefined {
    if (!imageId) return undefined;
    const face = this.faces.get(imageId);
    if (face === undefined) {
      this.faces.set(imageId, 'loading');
      // Without its picture a token still shows its initial.
      loadPicture(imageId).then(
        (texture) => {
          this.faces.set(imageId, texture);
          this.requestFrame();
        },
        () => this.faces.delete(imageId),
      );
    }
    return face instanceof Texture ? face : undefined;
  }

  private symbolOf({ symbol }: Token): Texture | undefined {
    if (!symbol) return undefined;
    const known = this.symbols.get(symbol);
    if (known) return known;
    const resource = paintSymbol(symbol, SYMBOL_PIXELS, SYMBOL_COLOR);
    const texture = new Texture({
      source: new CanvasSource({ resource, autoGenerateMipmaps: true }),
    });
    this.symbols.set(symbol, texture);
    return texture;
  }

  // Drawing

  private resize(): void {
    if (!this.app || !this.host) return;
    const { clientWidth: width, clientHeight: height } = this.host;
    if (!width || !height) return;
    const { screen, camera } = this;
    this.app.renderer.resize(width, height);
    this.screen = { width, height };
    // What was in the middle stays there.
    this.setCamera({
      zoom: camera.zoom,
      x: camera.x + (width - screen.width) / 2,
      y: camera.y + (height - screen.height) / 2,
    });
  }

  private setCamera(camera: Camera): void {
    this.camera = this.scene ? keepInSight(camera, this.scene, this.screen) : camera;
    this.requestFrame();
  }

  private zoom(anchor: Point, factor: number): void {
    const { scene, screen, grid } = this;
    if (!scene || !grid) return;
    this.setCamera(zoomAt(this.camera, anchor, factor, { map: scene, screen, square: grid.size }));
  }

  /** Draws once in the next frame; nothing runs while nothing changes. */
  private requestFrame(): void {
    if (!this.app || this.frame) return;
    this.lastFrame = performance.now();
    this.frame = requestAnimationFrame((now) => this.draw(now));
  }

  private draw(now: number): void {
    this.frame = 0;
    if (!this.app) return;
    const passed = Math.max(0, now - this.lastFrame);
    const { camera, scene, grid } = this;
    this.world.visible = this.names.visible = this.pins.visible = Boolean(scene);
    if (scene && grid) {
      this.world.position.set(camera.x, camera.y);
      this.world.scale.set(camera.zoom);
      // The stored picture may be of another size only by rounding.
      this.map.setSize(scene.width, scene.height);
      this.fog.setSize(scene.width, scene.height);
      this.drawGrid(scene, grid);
      let moving = false;
      for (const piece of this.pieces.values()) {
        moving = this.approach(piece, passed) || moving;
        this.drawPiece(piece, grid);
      }
      this.box.clear();
      this.drawLanding(grid);
      for (const piece of this.pinPieces.values()) this.drawPin(piece, grid);
      this.drawBox();
      this.drawFogDrafts(grid);
      if (moving) this.requestFrame();
    }
    this.app.render();
  }

  /** Moves a token on screen toward where it belongs. True while it is not there. */
  private approach(piece: Piece, passed: number): boolean {
    const { shown, target } = piece;
    const x = target.x - shown.x;
    const y = target.y - shown.y;
    const held = this.gesture?.kind === 'drag' && this.gesture.tokenId === piece.token.id;
    if (held || prefersStillness() || Math.hypot(x, y) < 0.01) {
      piece.shown = target;
      return false;
    }
    const step = 1 - Math.exp(-passed / 55);
    piece.shown = { x: shown.x + x * step, y: shown.y + y * step };
    return true;
  }

  private drawGrid(scene: Scene, grid: Grid): void {
    const { gridLines, camera } = this;
    gridLines.clear();
    // While it is being edited the grid always shows.
    if (!(grid.visible || this.draftGrid) || grid.size * camera.zoom < GRID_FROM) return;
    for (let x = grid.offsetX; x <= scene.width; x += grid.size) {
      gridLines.moveTo(x, 0).lineTo(x, scene.height);
    }
    for (let y = grid.offsetY; y <= scene.height; y += grid.size) {
      gridLines.moveTo(0, y).lineTo(scene.width, y);
    }
    const strong = Boolean(this.draftGrid);
    gridLines.stroke({
      width: (strong ? 1.5 : 1) / camera.zoom,
      color: grid.tone === 'light' ? 0xffffff : 0x000000,
      alpha: strong ? 0.8 : 0.35,
    });
  }

  private drawPiece(piece: Piece, grid: Grid): void {
    const { token, body, name } = piece;
    body.visible = !this.isKept(piece);
    if (!body.visible) {
      name.visible = false;
      return;
    }
    const { zoom } = this.camera;
    const isSelected = token.id === this.selected;
    const isTurn = token.id === this.turn;
    const held = this.gesture?.kind === 'drag' && this.gesture.tokenId === token.id;
    const face = this.faceOf(token) ?? (token.imageId ? piece.face : undefined);
    piece.face = face;
    const symbol = face ? undefined : this.symbolOf(token);
    const width = token.size * grid.size;
    const health = this.health.get(token.id);
    const look = [
      ...[token.name, token.color, width, face?.uid, symbol?.uid],
      ...[isSelected, isTurn, health],
    ].join('|');
    if (look !== piece.look) {
      piece.look = look;
      drawToken(body, token, width, { face, symbol }, { isSelected, isTurn, health });
    }
    const middle = this.middleOf(piece.shown, token);
    body.position.copyFrom(middle);
    body.alpha = token.hidden ? HIDDEN_ALPHA : 1;
    body.scale.set(held ? 1.08 : 1);

    // Names keep their size on screen.
    const label = token.hidden ? `${token.name} (${copy.board.hiddenMark})` : token.name;
    if (name.text !== label) name.text = label;
    name.visible = isSelected || width * zoom >= NAME_FROM;
    name.position.set(
      Math.round(middle.x * zoom + this.camera.x),
      Math.round((middle.y + width / 2) * zoom + this.camera.y + 3),
    );
  }

  /** Pins keep about the same size on screen, so their labels can always be read. */
  private drawPin(piece: PinPiece, grid: Grid): void {
    const { camera } = this;
    const { pin, body } = piece;
    body.visible = pin.sceneId === this.scene?.id;
    if (!body.visible) return;
    const radius = this.pinRadius(grid);
    const look = [pin.label, pin.isOpen, radius].join('|');
    if (look !== piece.look) {
      piece.look = look;
      drawPin(body, pin, radius);
    }
    const { x, y } = this.toMapPixels(piece.at);
    body.position.set(
      Math.round(x * camera.zoom + camera.x),
      Math.round(y * camera.zoom + camera.y),
    );
  }

  private pinRadius(grid: Grid): number {
    const radius = Math.round(grid.size * this.camera.zoom * 0.34);
    return Math.min(PIN_MAX, Math.max(PIN_MIN, radius));
  }

  /** Marks the squares where the token in the hand would land, or what comes from elsewhere. */
  private drawLanding(grid: Grid): void {
    const { landing, box, gesture, carried } = this;
    landing.clear();
    const mark = (on: Graphics, { x, y }: Point, size: number) => {
      const side = size * grid.size;
      return on.rect(grid.offsetX + x * grid.size, grid.offsetY + y * grid.size, side, side);
    };
    const choose = (on: Graphics, place: Point, size: number) =>
      mark(on, place, size)
        .fill({ color: HIGHLIGHT, alpha: 0.25 })
        .stroke({ width: 2 / this.camera.zoom, color: HIGHLIGHT });
    for (const id of carried?.beside ?? []) {
      const piece = this.pieces.get(id);
      if (!piece) continue;
      for (const square of squaresInReach({ ...piece.target, size: piece.token.size })) {
        mark(landing, square, 1).fill({ color: HIGHLIGHT, alpha: 0.18 });
      }
    }
    // It is not on the map yet, so its place shows over the fog and whoever stands there.
    const goal = carried?.landing;
    if (goal && 'place' in goal) choose(box, goal.place, 1);
    else if (goal?.takes) {
      choose(box, this.pieces.get(goal.token.id)?.target ?? goal.token, goal.token.size);
    }
    const piece = gesture?.kind === 'drag' && !gesture.free && this.pieces.get(gesture.tokenId);
    if (!piece) return;
    choose(landing, this.landingOf(piece, false), piece.token.size);
  }

  private drawBox(): void {
    if (this.gesture?.kind !== 'align') return;
    const { x, y, side } = boxBetween(this.gesture.start, this.gesture.end);
    const third = side / 3;
    for (const step of [1, 2]) {
      this.box.moveTo(x + step * third, y).lineTo(x + step * third, y + side);
      this.box.moveTo(x, y + step * third).lineTo(x + side, y + step * third);
    }
    this.box
      .rect(x, y, side, side)
      .fill({ color: HIGHLIGHT, alpha: 0.15 })
      .stroke({ width: 2 / this.camera.zoom, color: HIGHLIGHT });
  }

  /** What is being drawn on the fog, and what the server did not confirm yet. */
  private drawFogDrafts(grid: Grid): void {
    const { gesture, fogDrafts, box, camera } = this;
    const drawing =
      gesture?.kind === 'fog'
        ? [{ reveals: gesture.tool.reveals, points: this.fogShape(gesture, grid) }]
        : [];
    for (const { reveals, points } of [...fogDrafts, ...drawing]) {
      const color = reveals ? TURN : 0x000000;
      box
        .poly(points.flat())
        .fill({ color, alpha: reveals ? 0.25 : 0.5 })
        .stroke({ width: 2 / camera.zoom, color: reveals ? TURN : 0xffffff });
    }
  }

  private fogShape(
    { tool, points, free }: Extract<Gesture, { kind: 'fog' }>,
    grid: Grid,
  ): FogArea['points'] {
    if (tool.shape === 'outline') return outlineOf(points, OUTLINE_TOLERANCE / this.camera.zoom);
    return squaresBetween(points[0]!, points.at(-1)!, grid, free);
  }

  // Input

  private handleInput(host: HTMLElement, signal: AbortSignal): void {
    const at = (event: MouseEvent): Point => {
      const { left, top } = host.getBoundingClientRect();
      return { x: event.clientX - left, y: event.clientY - top };
    };
    host.addEventListener(
      'pointerdown',
      (event) => {
        if (event.pointerType === 'mouse' && event.button > 1) return;
        host.setPointerCapture(event.pointerId);
        this.pointers.set(event.pointerId, at(event));
        this.press(at(event), event);
      },
      { signal },
    );
    host.addEventListener(
      'pointermove',
      (event) => {
        if (this.pointers.has(event.pointerId)) {
          this.pointers.set(event.pointerId, at(event));
          this.drag(at(event), event.altKey);
        } else if (event.pointerType === 'mouse') {
          const isDrawing = this.aligning || this.fogTool !== undefined;
          const pin = isDrawing ? undefined : this.pinAt(at(event), false)?.pin;
          const token = isDrawing || pin ? undefined : this.tokensAt(at(event), false)[0];
          if (host.title !== (pin?.title ?? '')) host.title = pin?.title ?? '';
          host.style.cursor = isDrawing
            ? 'crosshair'
            : token && this.canMove(token)
              ? 'move'
              : (token ?? pin)
                ? 'pointer'
                : 'grab';
        }
      },
      { signal },
    );
    host.addEventListener(
      'pointerup',
      (event) => {
        if (!this.pointers.delete(event.pointerId)) return;
        this.release(event.altKey);
      },
      { signal },
    );
    host.addEventListener(
      'pointercancel',
      (event) => {
        if (this.pointers.delete(event.pointerId)) this.cancel();
      },
      { signal },
    );
    host.addEventListener(
      'wheel',
      (event) => {
        event.preventDefault();
        const lines = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : 1;
        // Pinching on a trackpad arrives as a wheel with Ctrl and small steps.
        const speed = event.ctrlKey ? 0.01 : 0.0016;
        const delta = Math.max(-300, Math.min(300, event.deltaY * lines));
        this.zoom(at(event), Math.exp(-delta * speed));
      },
      { signal, passive: false },
    );
    host.addEventListener('keydown', (event) => this.handleKey(event), { signal });
  }

  private press(point: Point, { pointerType, button, altKey }: PointerEvent): void {
    if (!this.scene) return;
    const middleButton = button === 1;
    if (this.pointers.size === 2) {
      this.cancel();
      this.gesture = { kind: 'pinch', ...this.pinch() };
    } else if (this.pointers.size > 2) {
      return;
    } else if (this.aligning && !middleButton) {
      const start = toMap(this.camera, point);
      this.gesture = { kind: 'align', start, end: start };
    } else if (this.fogTool && !middleButton) {
      const points = [toMap(this.camera, point)];
      this.gesture = { kind: 'fog', tool: this.fogTool, points, free: altKey };
      this.requestFrame();
    } else {
      const touch = pointerType === 'touch';
      const tokens = middleButton ? [] : this.tokensAt(point, touch);
      const pin = middleButton ? undefined : this.pinAt(point, touch, tokens[0]);
      this.gesture = {
        kind: 'press',
        start: point,
        tokenIds: pin ? [] : tokens.map(({ id }) => id),
        pinId: pin?.pin.id ?? null,
      };
    }
  }

  private drag(point: Point, free: boolean): void {
    const { gesture } = this;
    if (gesture?.kind === 'press') {
      const { start, tokenIds, pinId } = gesture;
      if (Math.hypot(point.x - start.x, point.y - start.y) < CLICK_SLOP) return;
      const movable = tokenIds
        .flatMap((id) => this.pieces.get(id) ?? [])
        .filter(({ token }) => this.canMove(token));
      // The one that is already selected may be under another.
      const piece = movable.find(({ token }) => token.id === this.selected) ?? movable[0];
      const pin = pinId ? this.pinPieces.get(pinId) : undefined;
      if (pinId && pin) {
        const { x, y } = this.toSquares(start);
        this.gesture = { kind: 'pin', pinId, grab: { x: x - pin.at.x, y: y - pin.at.y } };
      } else if (piece) {
        const { x, y } = this.toSquares(start);
        this.gesture = {
          kind: 'drag',
          tokenId: piece.token.id,
          grab: { x: x - piece.shown.x, y: y - piece.shown.y },
          free,
        };
        // Above the others while it is in the air.
        this.layerOf(piece.token).addChild(piece.body);
        this.listener?.onSelect(piece.token.id);
      } else {
        this.gesture = { kind: 'pan', last: start };
      }
      this.drag(point, free);
    } else if (gesture?.kind === 'pan') {
      const { camera } = this;
      this.setCamera({
        zoom: camera.zoom,
        x: camera.x + point.x - gesture.last.x,
        y: camera.y + point.y - gesture.last.y,
      });
      gesture.last = point;
    } else if (gesture?.kind === 'drag') {
      const piece = this.pieces.get(gesture.tokenId);
      if (!piece || !this.scene) return;
      const { x, y } = this.toSquares(point);
      gesture.free = free;
      piece.target = keepOnMap(this.scene, piece.token.size, {
        x: x - gesture.grab.x,
        y: y - gesture.grab.y,
      });
      const now = performance.now();
      if (now - this.lastSent >= SEND_EVERY_MS) {
        this.lastSent = now;
        this.listener?.onMove({ id: gesture.tokenId, ...piece.target, done: false });
      }
      this.requestFrame();
    } else if (gesture?.kind === 'pin') {
      const piece = this.pinPieces.get(gesture.pinId);
      if (!piece || !this.scene) return;
      const { x, y } = this.toSquares(point);
      // Like a token of one square, whose corner is half a square away.
      const corner = { x: x - gesture.grab.x - 0.5, y: y - gesture.grab.y - 0.5 };
      const kept = keepOnMap(this.scene, 1, corner);
      piece.at = { x: kept.x + 0.5, y: kept.y + 0.5 };
      this.requestFrame();
    } else if (gesture?.kind === 'pinch') {
      const { center, distance } = this.pinch();
      const factor = distance / gesture.distance;
      const { camera } = this;
      this.camera = {
        zoom: camera.zoom,
        x: camera.x + center.x - gesture.center.x,
        y: camera.y + center.y - gesture.center.y,
      };
      Object.assign(gesture, { center, distance });
      this.zoom(center, factor);
    } else if (gesture?.kind === 'align') {
      gesture.end = toMap(this.camera, point);
      this.requestFrame();
    } else if (gesture?.kind === 'fog') {
      const next = toMap(this.camera, point);
      const last = gesture.points.at(-1)!;
      const distance = Math.hypot(next.x - last.x, next.y - last.y) * this.camera.zoom;
      gesture.free = free;
      if (distance >= OUTLINE_STEP) gesture.points.push(next);
      this.requestFrame();
    }
  }

  private release(free: boolean): void {
    const { gesture, scene } = this;
    this.gesture = undefined;
    if (gesture?.kind === 'press') {
      if (gesture.pinId) this.listener?.onPin(gesture.pinId);
      else {
        // Another click on the same place goes on to what lies beneath.
        const { tokenIds } = gesture;
        const next = tokenIds.findIndex((id) => id === this.selected) + 1;
        this.listener?.onSelect(tokenIds[next] ?? tokenIds[0] ?? null);
      }
    } else if (gesture?.kind === 'pin') {
      const piece = this.pinPieces.get(gesture.pinId);
      if (piece) {
        const { sceneId } = piece.pin;
        this.listener?.onPinMoved(gesture.pinId, { sceneId, x: piece.at.x, y: piece.at.y });
      }
    } else if (gesture?.kind === 'drag') {
      const piece = this.pieces.get(gesture.tokenId);
      if (piece) this.place(piece, this.landingOf(piece, free));
    } else if (gesture?.kind === 'align' && scene) {
      const box = boxBetween(gesture.start, gesture.end);
      if (box.side * this.camera.zoom > CLICK_SLOP * 3) {
        this.listener?.onAligned(gridFromBox(box, scene));
      }
    } else if (gesture?.kind === 'fog') {
      this.finishFog({ ...gesture, free });
    } else if (gesture?.kind === 'pinch') {
      // The finger that stays goes on moving the map.
      const [last] = this.pointers.values();
      if (last) this.gesture = { kind: 'pan', last };
    }
    this.requestFrame();
  }

  /** Hands over the area that was drawn, unless there is nothing inside it. */
  private finishFog(gesture: Extract<Gesture, { kind: 'fog' }>): void {
    const { grid } = this;
    if (!grid) return;
    const points = this.fogShape(gesture, grid);
    const [xs, ys] = [points.map(([x]) => x), points.map(([, y]) => y)];
    const isFlat = [xs, ys].some((all) => Math.max(...all) === Math.min(...all));
    if (points.length < 3 || isFlat) return;
    const area: FogArea = { reveals: gesture.tool.reveals, points };
    this.fogDrafts.push(area);
    this.listener?.onFog(area);
  }

  /** A gesture that became something else: a token in the hand stays where it is. */
  private cancel(): void {
    const { gesture } = this;
    this.gesture = undefined;
    const piece = gesture?.kind === 'drag' && this.pieces.get(gesture.tokenId);
    if (piece) this.place(piece, this.landingOf(piece, false));
    if (gesture?.kind === 'pin') this.returnPins();
    this.requestFrame();
  }

  private handleKey(event: KeyboardEvent): void {
    if (event.ctrlKey || event.metaKey || !this.scene) return;
    const step = ARROWS[event.key];
    if (step) this.moveByKey(step, event.shiftKey);
    else if (event.key === '+' || event.key === '=') this.zoomBy(1.25);
    else if (event.key === '-') this.zoomBy(0.8);
    else if (event.key === '0') this.reset();
    else if (event.key === 'Escape') this.listener?.onSelect(null);
    else return;
    event.preventDefault();
  }

  /** Arrows move the selected token by a square, or the map when there is none. */
  private moveByKey(step: Point, far: boolean): void {
    const piece = this.selected ? this.pieces.get(this.selected) : undefined;
    if (piece && this.canMove(piece.token)) {
      const { size } = piece.token;
      const by = far ? 5 : Math.min(1, size);
      this.place(piece, {
        x: snapToGrid(piece.target.x + step.x * by, size),
        y: snapToGrid(piece.target.y + step.y * by, size),
      });
    } else if (!piece) {
      const { camera } = this;
      const by = far ? 240 : 80;
      this.setCamera({
        zoom: camera.zoom,
        x: camera.x - step.x * by,
        y: camera.y - step.y * by,
      });
    }
  }

  private place(piece: Piece, position: Point): void {
    if (!this.scene) return;
    piece.target = keepOnMap(this.scene, piece.token.size, position);
    this.listener?.onMove({ id: piece.token.id, ...piece.target, done: true });
    this.requestFrame();
  }

  private landingOf({ target, token }: Piece, free: boolean): Point {
    if (free) return target;
    return { x: snapToGrid(target.x, token.size), y: snapToGrid(target.y, token.size) };
  }

  private toSquares(point: Point): Point {
    const { x, y } = toMap(this.camera, point);
    const grid = this.grid!;
    return { x: (x - grid.offsetX) / grid.size, y: (y - grid.offsetY) / grid.size };
  }

  /**
   * The tokens at a point of the screen, the one on top first: what can be moved comes
   * before the rest, and who stands on an item before it. A finger also finds one that it
   * only comes near.
   */
  private tokensAt(point: Point, touch: boolean): Token[] {
    const { grid, camera } = this;
    if (!grid) return [];
    const near: Token[] = [];
    const under = new Set<Token>();
    for (const piece of this.pieces.values()) {
      if (this.isKept(piece)) continue;
      const { token, shown } = piece;
      const middle = this.middleOf(shown, token);
      const radius = (token.size * grid.size * camera.zoom) / 2;
      const distance = Math.hypot(
        middle.x * camera.zoom + camera.x - point.x,
        middle.y * camera.zoom + camera.y - point.y,
      );
      if (distance <= radius) under.add(token);
      if (distance <= Math.max(radius, touch ? TOUCH_RADIUS : 0)) near.push(token);
    }
    const rank = (token: Token) => (this.canMove(token) ? 2 : 0) + (isItem(token) ? 0 : 1);
    const [first, ...others] = near.toReversed().sort((a, b) => rank(b) - rank(a));
    return first ? [first, ...others.filter((token) => under.has(first) && under.has(token))] : [];
  }

  /**
   * The pin at a point of the screen. Between a pin and a token that are both only
   * near a finger, the closer one is meant.
   */
  private pinAt(point: Point, touch: boolean, token?: Token): PinPiece | undefined {
    const { grid } = this;
    if (!grid) return undefined;
    const radius = this.pinRadius(grid) + 2;
    const distanceTo = (place: Point) => {
      const { x, y } = this.toMapPixels(place);
      const { camera } = this;
      return Math.hypot(x * camera.zoom + camera.x - point.x, y * camera.zoom + camera.y - point.y);
    };
    const piece = token && this.pieces.get(token.id);
    const half = (token?.size ?? 0) / 2;
    const rival = piece
      ? distanceTo({ x: piece.shown.x + half, y: piece.shown.y + half })
      : Infinity;
    let found: { readonly piece: PinPiece; readonly distance: number } | undefined;
    for (const candidate of this.pinPieces.values()) {
      if (candidate.pin.sceneId !== this.scene?.id) continue;
      const distance = distanceTo(candidate.at);
      const isNear = distance <= radius || (touch && distance <= Math.min(TOUCH_RADIUS, rival));
      if (isNear && distance < (found?.distance ?? Infinity)) {
        found = { piece: candidate, distance };
      }
    }
    return found?.piece;
  }

  private pinch(): { center: Point; distance: number } {
    const [first, second] = [...this.pointers.values()] as [Point, Point];
    return {
      center: { x: (first.x + second.x) / 2, y: (first.y + second.y) / 2 },
      distance: Math.max(1, Math.hypot(first.x - second.x, first.y - second.y)),
    };
  }
}

const ARROWS: Record<string, Point> = {
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
};

const NAME_STYLE: TextStyleOptions = {
  fontFamily: FONT,
  fontSize: 13,
  fontWeight: '600',
  fill: TEXT,
  stroke: { color: INK, width: 4, join: 'round' },
};

const INITIAL_SIZE = 96;

/** The covered parts of a map, as the game master sees them. */
function fogPicture({ width, height }: Size, fog: Fog): Texture {
  const scale = Math.min(1, FOG_SIDE / Math.max(width, height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(width * scale));
  canvas.height = Math.max(1, Math.round(height * scale));
  const context = canvas.getContext('2d');
  if (context) {
    context.fillStyle = FOG;
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.scale(canvas.width / width, canvas.height / height);
    for (const { reveals, points } of fog) {
      context.globalCompositeOperation = reveals ? 'destination-out' : 'source-over';
      context.beginPath();
      points.forEach(([x, y]) => context.lineTo(x, y));
      context.fill();
    }
  }
  return new Texture({ source: new CanvasSource({ resource: canvas }) });
}

const stillness = window.matchMedia('(prefers-reduced-motion: reduce)');
const prefersStillness = () => stillness.matches;

async function loadPicture(imageId: string): Promise<Texture> {
  const response = await fetch(api.imageUrl(imageId));
  if (!response.ok) throw new Error(`Image ${imageId}: ${response.status}`);
  const resource = await createImageBitmap(await response.blob());
  // Mipmaps keep a large map smooth when it is shown small.
  return new Texture({ source: new ImageSource({ resource, autoGenerateMipmaps: true }) });
}

const isItem = ({ takeable }: Token) => takeable !== null;

/** What fills a token: its picture, else its symbol, else its initial. */
interface Looks {
  readonly face: Texture | undefined;
  readonly symbol: Texture | undefined;
}

interface Marks {
  readonly isSelected: boolean;
  readonly isTurn: boolean;
  /** From 0 to 1; undefined without a bar. */
  readonly health: number | undefined;
}

/** Draws a token around the origin of its container: round or, for an item, with corners. */
function drawToken(
  body: Container,
  token: Token,
  width: number,
  { face, symbol }: Looks,
  { isSelected, isTurn, health }: Marks,
): void {
  const { name, color } = token;
  body.removeChildren().forEach((child) => child.destroy({ children: true }));
  // A small gap keeps neighbors apart.
  const radius = width * 0.46;
  const ring = width * 0.07;
  const outline = (graphics: Graphics, reach: number) =>
    isItem(token)
      ? graphics.roundRect(-reach, -reach, 2 * reach, 2 * reach, reach * 0.44)
      : graphics.circle(0, 0, reach);
  const disc = new Graphics();
  if (isTurn) disc.circle(0, 0, radius * 1.32).fill({ color: TURN, alpha: 0.45 });
  outline(disc, radius).fill(RAISED);
  if (face) {
    const picture = new Sprite({ texture: face, anchor: 0.5 });
    picture.setSize(radius * 2);
    const mask = outline(new Graphics(), radius - ring / 2).fill(0xffffff);
    picture.mask = mask;
    body.addChild(disc, picture, mask);
  } else if (symbol) {
    const picture = new Sprite({ texture: symbol, anchor: 0.5 });
    picture.setSize(radius * 1.24);
    body.addChild(disc, picture);
  } else {
    const initial = new Text({
      text: [...name][0]?.toUpperCase() ?? '',
      style: { fontFamily: FONT, fontSize: INITIAL_SIZE, fontWeight: '700', fill: TEXT },
      anchor: 0.5,
    });
    initial.scale.set((width * 0.46) / INITIAL_SIZE);
    body.addChild(disc, initial);
  }
  const rim = new Graphics();
  if (isTurn) rim.circle(0, 0, radius * 1.32).stroke({ width: ring * 0.6, color: TURN });
  if (isSelected) {
    outline(rim, radius + ring * 0.7).stroke({ width: ring * 0.8, color: 0xffffff });
  }
  outline(rim, radius - ring / 2).stroke({ width: ring, color });
  if (health !== undefined) drawHealth(rim, width, health);
  body.addChild(rim);
}

/** A pin is a filled square, so nobody takes it for a token. */
function drawPin(body: Container, { label, isOpen }: Pin, radius: number): void {
  body.removeChildren().forEach((child) => child.destroy({ children: true }));
  const shape = new Graphics()
    .roundRect(-radius, -radius, 2 * radius, 2 * radius, radius * 0.45)
    .fill(isOpen ? HIGHLIGHT : PIN)
    .stroke({ width: 2, color: isOpen ? 0xffffff : INK });
  const text = new Text({
    text: label,
    style: {
      fontFamily: FONT,
      fontSize: Math.round(radius * (label.length > 2 ? 0.95 : 1.25)),
      fontWeight: '800',
      fill: INK,
    },
    resolution: 2 * Math.min(2, window.devicePixelRatio),
    anchor: 0.5,
  });
  body.addChild(shape, text);
}

/** A bar over the lower edge of a token, as wide as what is left of its hit points. */
function drawHealth(graphics: Graphics, width: number, health: number): void {
  const length = width * 0.76;
  const height = width * 0.13;
  const edge = width * 0.025;
  const [x, y] = [-length / 2, width * 0.31];
  graphics.roundRect(x - edge, y - edge, length + 2 * edge, height + 2 * edge, height).fill(INK);
  if (health <= 0) return;
  const color = health > 0.5 ? HEALTHY : health > 0.25 ? BLOODIED : DYING;
  // Never so short that it disappears.
  graphics.roundRect(x, y, Math.max(height, length * health), height, height / 2).fill(color);
}
