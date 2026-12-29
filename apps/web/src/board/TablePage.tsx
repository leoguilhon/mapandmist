import {
  emptyPurse,
  type CharacterChange,
  type HitPointChange,
  type ItemStack,
  type KitItem,
  type Purse,
} from '@app/dnd5e';
import {
  areBeside,
  sideOf,
  wholeMap,
  type Character,
  type CharacterInput,
  type NewCharacterInput,
  type ChatMessage,
  type CombatMessage,
  type CreatedItem,
  type DropMessage,
  type SceneInput,
  type StoryPlace,
  type TakenPart,
  type Token,
  type TokenInput,
} from '@app/shared';
import {
  ArrowLeft,
  Backpack,
  BookOpen,
  CloudFog,
  Copy,
  Eye,
  EyeOff,
  Hand,
  Heart,
  Images,
  Library,
  Lock,
  Maximize,
  MessageCircle,
  Minus,
  Package,
  PackageMinus,
  PackageOpen,
  PackagePlus,
  Pencil,
  Plus,
  ScrollText,
  Swords,
  Trash2,
  Users,
  VenetianMask,
  X,
} from 'lucide-react';
import { lazy, Suspense, useEffect, useEffectEvent, useRef, useState, type ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { useAccount } from '../account/account-context.js';
import { api, ApiError, errorText } from '../api.js';
import { CreatureSheet } from '../bestiary/CreatureSheet.js';
import { useBestiary } from '../bestiary/use-bestiary.js';
import { BringDialog } from '../characters/BringDialog.js';
import { callsInCampaign } from '../characters/calls.js';
import { CharacterForm } from '../characters/CharacterForm.js';
import { CharacterSheet, type SheetPart } from '../characters/CharacterSheet.js';
import { CharactersPanel } from '../characters/CharactersPanel.js';
import { mustChoose } from '../characters/heroes.js';
import { HeroPicker } from '../characters/HeroPicker.js';
import { DropDialog } from '../characters/DropDialog.js';
import type { PortraitChoice } from '../characters/PortraitPicker.js';
import { ShareDialog, type Sharer } from '../characters/ShareDialog.js';
import { ChatPanel } from '../chat/ChatPanel.js';
import { Message } from '../chat/Message.js';
import { allUnread, useChatSides } from '../chat/use-chat-sides.js';
import { useRolls } from '../chat/use-rolls.js';
import { LoadCampaign, type LoadedCampaign } from '../campaigns/LoadCampaign.js';
import { CombatPanel } from '../combat/CombatPanel.js';
import { TurnNotice } from '../combat/TurnNotice.js';
import { CompendiumPanel } from '../compendium/CompendiumPanel.js';
import { useBrowsing } from '../compendium/use-browsing.js';
import { useCompendium } from '../compendium/use-compendium.js';
import { DiceLayer, type DiceHandle } from '../dice/DiceLayer.js';
import { useHand } from '../dice/use-hand.js';
import { copy } from '../copy.js';
import { Avatar } from '../profile/Avatar.js';
import { pinsOf } from '../story/pages.js';
import { StoryPanel } from '../story/StoryPanel.js';
import { useTable } from '../table/use-table.js';
import { openerFor } from '../text/links.js';
import { ConfirmDialog } from '../ui/ConfirmDialog.js';
import type { Drag } from '../ui/drag.js';
import { ToolButton } from '../ui/ToolButton.js';
import { useSubmit } from '../ui/use-submit.js';
import type { Point } from './geometry.js';
import { BoardView, type BoardListener, type FogTool, type Landing } from './board-view.js';
import { ContainerDialog } from './ContainerDialog.js';
import { ContainerView } from './ContainerView.js';
import { FogBar } from './FogBar.js';
import { healthOf, inputOf } from './health.js';
import { SceneSettings } from './SceneSettings.js';
import { ScenesPanel, UploadMap } from './ScenesPanel.js';
import { isSurprise, keepPlayerView, readPlayerView } from './player-view.js';
import { ItemTokenSheet } from './ItemTokenSheet.js';
import { TakerDialog } from './TakerDialog.js';
import { lookOf, TokenDisc } from './TokenDisc.js';
import { TokenForm, type PictureChange } from './TokenForm.js';
import { TokensPanel } from './TokensPanel.js';

const CreationDialog = lazy(() =>
  import('../characters/CreationDialog.js').then((module) => ({ default: module.CreationDialog })),
);
const text = copy.board;

/** Matches the layout of the table in the styles. */
const smallScreen = window.matchMedia('(max-width: 48rem)');

/** What to tell the server about where something landed; null for nowhere. */
function goalOf(landing: Landing | undefined): DropMessage['to'] {
  if (!landing) return null;
  if ('place' in landing) return landing.place;
  return landing.takes ? { tokenId: landing.token.id } : null;
}

/** How wide a square is on screen at least for a finger to put something there. */
const TOUCH_SQUARE = 44;

/** How long a message stays on screen while the chat is closed. */
const TOAST_MS = 7000;

type Panel =
  | 'scenes'
  | 'settings'
  | 'tokens'
  | 'combat'
  | 'characters'
  | 'compendium'
  | 'story'
  /** The sheet of the selected token, whichever that is. */
  | 'token';
type OpenDialog =
  | { readonly kind: 'token'; readonly token: Token | undefined }
  | { readonly kind: 'remove-token'; readonly token: Token }
  /** Who takes something, or takes the coins to share them. */
  | {
      readonly kind: 'take';
      readonly token: Token;
      readonly part: TakenPart;
      readonly shares: boolean;
    }
  /** With whom: the coins of a chest, or the ones a character has. */
  | { readonly kind: 'share'; readonly token?: Token; readonly holder?: Character }
  | { readonly kind: 'put-inside'; readonly token: Token }
  | {
      readonly kind: 'drop';
      readonly character: Character;
      readonly held: KitItem;
      /** Where it was dragged to; without it, these are there to choose from. */
      readonly landing: Landing | undefined;
      readonly takers: readonly Token[];
    }
  | { readonly kind: 'remove-scene' }
  | { readonly kind: 'end-combat' }
  | {
      readonly kind: 'character';
      /** A new one on the sheet with every field, instead of step by step. */
      readonly byHand?: true;
      readonly character: Character | undefined;
      /** Whether the new one is who the person plays from now on. */
      readonly plays?: boolean;
    }
  | { readonly kind: 'bring-character'; readonly plays?: boolean }
  | { readonly kind: 'choose-hero' }
  | { readonly kind: 'remove-character'; readonly character: Character };

export function TablePage() {
  // Someone who became or stopped being the game master starts again as what they are.
  return (
    <LoadCampaign>{(loaded) => <Table key={loaded.campaign.role} {...loaded} />}</LoadCampaign>
  );
}

/** What another page may ask of the table when it opens it. */
interface TableRequest {
  /** Starts with the first page of the story. */
  readonly readStory?: boolean;
}

/** The table on the whole screen: the map, and around it what this person may use. */
function Table({ campaign, onRefresh }: LoadedCampaign) {
  const account = useAccount();
  const isGameMaster = campaign.role === 'gm';
  const { pathname, state } = useLocation();
  const asked = state as TableRequest | null;
  const readsStory = isGameMaster && asked?.readStory === true;
  const [view] = useState(() => new BoardView());
  const mapRef = useRef<HTMLDivElement>(null);
  const diceRef = useRef<DiceHandle>(null);
  const [chatOpen, setChatOpen] = useState(() => !smallScreen.matches);
  const sides = useChatSides(campaign);
  const unread = allUnread(sides.unread);
  const [toast, setToast] = useState<ChatMessage>();
  const [refused, setRefused] = useState<string>();
  const table = useTable(campaign.id, {
    onChanged: onRefresh,
    onBoard: (board) => view.setBoard(board),
    onMoved: (move) => view.moveToken(move),
    onToken: ({ id, token }) => view.setToken(id, token),
    onSaid: (message) => {
      const side = sideOf(message.to);
      if (chatOpen && side === sides.side) return;
      setToast(message);
      if (message.authorId !== account.id) sides.addUnread(side);
    },
    onRefused: (code) => {
      setRefused(copy.errors[code]);
      diceRef.current?.forget();
    },
  });
  const bestiary = useBestiary(isGameMaster, table.creatures, table.pictures?.creatures);
  const compendium = useCompendium(table.items, table.pictures?.items);
  const hand = useHand(useRolls(campaign, table.send), {
    ...{ characters: table.characters, kitOf: compendium.kitOf },
    ...{ draft: chatOpen ? sides.draft : '', onDraft: sides.setDraft, audience: sides.audience },
  });
  const { rolls } = hand;
  const browsing = useBrowsing(isGameMaster ? 'creatures' : 'items');
  const { board, scenes, online, reconnecting, characters, party, heroes, story } = table;
  const scene = board?.scene;

  const [panel, setPanel] = useState<Panel | undefined>(readsStory ? 'story' : undefined);
  const [dialog, setDialog] = useState<OpenDialog>();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [map, setMap] = useState<'loading' | 'ready' | 'failed'>('ready');
  /** Changes to the scene on screen that are not saved yet, for the picture it has. */
  const [edited, setEdited] = useState<{ imageId: string; input: SceneInput }>();
  const [aligning, setAligning] = useState(false);
  const [fogTool, setFogTool] = useState<FogTool>({ reveals: true, shape: 'rectangle' });
  const [fogOpen, setFogOpen] = useState(false);
  /** Areas are drawn faster than they are saved, and their order matters. */
  const fogChanges = useRef(Promise.resolve());
  /** Null for the list; undefined until someone chooses, when an only sheet opens by itself. */
  const [openedId, setOpenedId] = useState<string | null>();
  const [sheetPart, setSheetPart] = useState<SheetPart>('sheet');
  const [placeHidden, setPlaceHidden] = useState(false);
  /** Who gets what is added from the compendium: the last sheet that was open. */
  const [receiverId, setReceiverId] = useState<string>();
  /** The panel the compendium was opened from, which is where it goes back to. */
  const [origin, setOrigin] = useState<'story' | 'characters' | 'token'>();
  /** The page of the story that is open: undefined for the first one, null for the list. */
  const [pageId, setPageId] = useState<string | null | undefined>(readsStory ? undefined : null);
  const [showPins, setShowPins] = useState(true);
  /** For who plays alone: the map keeps its surprises from the game master too. */
  const [asPlayer, setAsPlayer] = useState(() => isGameMaster && readPlayerView(campaign.id));
  /**
   * Without a group, whoever sees the map as a player is the only one who plays. Everyone who
   * plays is asked who they are, until they choose or put it off.
   */
  const playsAlone = isGameMaster && campaign.table === null && asPlayer;
  const [putOff, setPutOff] = useState(false);
  /** Passages of the story they asked to see. */
  const [revealed, setRevealed] = useState<ReadonlySet<string>>(new Set());
  const asksHero =
    dialog?.kind === 'choose-hero' ||
    (!dialog &&
      !putOff &&
      (!isGameMaster || playsAlone) &&
      mustChoose(account.id, characters, heroes));
  /** One after the other, so every one of a row of clicks counts. */
  const placements = useRef(Promise.resolve());
  const { busy, error, submit, clearError } = useSubmit();
  /** A token that was created, but whose picture failed: saving again must not repeat it. */
  const createdToken = useRef<string>(undefined);

  const selected = board?.tokens.find(({ id }) => id === selectedId);
  /** Players do not see how hurt a token is, nor open a sheet from it. */
  const tokenSheets = isGameMaster ? characters : undefined;
  const selectedHealth = selected && healthOf(selected, tokenSheets);
  const selectedCreature = selected && bestiary.find(selected.creatureId);
  const selectedCharacter = selected && tokenSheets?.find(({ id }) => id === selected.characterId);
  const selectedStack = selected?.item;
  const selectedItem =
    typeof selectedStack?.item === 'string'
      ? compendium.findItem(selectedStack.item)
      : selectedStack?.item;
  const isItem = typeof selected?.takeable === 'boolean';
  const isContainer = typeof selected?.open === 'boolean';
  /** What the selected token lies in, and what lies in it. */
  const outer = selected && board?.tokens.find(({ id }) => id === selected.insideId);
  const contents = board?.tokens.filter(({ insideId }) => insideId === (selected?.id ?? '')) ?? [];
  const containers = board?.tokens.filter(({ open }) => open !== null) ?? [];
  /** Where the game master puts what they add from the compendium, instead of on the map. */
  const filled = isGameMaster ? (isContainer ? selected : outer) : undefined;
  const hasSheet =
    Boolean(selectedHealth ?? selectedCreature ?? selectedItem) || selected?.open === true;
  const tokenSheetOpen = panel === 'token' && hasSheet;
  const openPage = pageId === undefined ? story?.[0] : story?.find(({ id }) => id === pageId);
  const settingsOpen = panel === 'settings' && scene !== undefined;
  const draft: SceneInput | undefined =
    scene &&
    (edited?.imageId === scene.imageId ? edited.input : { name: scene.name, grid: scene.grid });
  const isShown = scene !== undefined && scene.id === scenes?.activeId;
  const isAligning = aligning && settingsOpen;
  const isFogging = fogOpen && isGameMaster && scene !== undefined;
  /** The tool in hand; without fog there is nothing to draw on. */
  const activeFogTool = isFogging && scene.fog ? fogTool : undefined;
  const combat = board?.combat ?? null;

  const events: BoardListener = {
    // While drawing nothing is selected: Escape puts the tool away.
    onSelect: (id) => (isFogging ? setFogOpen(false) : setSelectedId(id)),
    onMove: table.move,
    onMap: setMap,
    onAligned: (grid) => {
      setAligning(false);
      if (scene && draft) {
        setEdited({
          imageId: scene.imageId,
          input: { ...draft, grid: { ...draft.grid, ...grid } },
        });
      }
    },
    onFog: (area) => changeFog((sceneId) => api.addFogArea(campaign.id, sceneId, area)),
    onPin: (id) => {
      openPanel('story');
      setPageId(id);
    },
    onPinMoved: (id, place) => {
      api.placePage(campaign.id, id, place).catch((failure: unknown) => {
        view.returnPins();
        setRefused(errorText(failure));
      });
    },
  };
  const handle = useEffectEvent(
    <Name extends keyof BoardListener>(name: Name, ...args: Parameters<BoardListener[Name]>) =>
      (events[name] as (...values: Parameters<BoardListener[Name]>) => void)(...args),
  );
  useEffect(
    () =>
      view.listen({
        onSelect: (id) => handle('onSelect', id),
        onMove: (move) => handle('onMove', move),
        onMap: (state) => handle('onMap', state),
        onAligned: (grid) => handle('onAligned', grid),
        onFog: (area) => handle('onFog', area),
        onPin: (id) => handle('onPin', id),
        onPinMoved: (id, place) => handle('onPinMoved', id, place),
      }),
    [view],
  );
  useEffect(() => (mapRef.current ? view.attach(mapRef.current) : undefined), [view]);
  const connected = online !== undefined;
  useEffect(
    () => view.setCanMove((token) => connected && (isGameMaster || token.ownerId === account.id)),
    [view, connected, isGameMaster, account.id],
  );
  /** On the map, that is the chest something lies in. */
  const markedToken = selected?.insideId ?? selected?.id ?? null;
  useEffect(() => view.setSelected(markedToken), [view, markedToken]);
  const draftGrid = settingsOpen ? draft?.grid : undefined;
  useEffect(() => view.setDraftGrid(draftGrid), [view, draftGrid]);
  useEffect(() => view.setAligning(isAligning), [view, isAligning]);
  useEffect(() => view.setFogTool(activeFogTool), [view, activeFogTool]);
  useEffect(() => view.setAsPlayer(asPlayer), [view, asPlayer]);
  useEffect(() => view.setTurn(combat?.turn ?? null), [view, combat?.turn]);
  // Asked for once: loading the table again starts as always.
  const navigate = useNavigate();
  useEffect(() => {
    if (asked) void navigate(pathname, { replace: true, state: null });
  }, [asked, navigate, pathname]);
  const markedId = panel === 'story' ? openPage?.id : undefined;
  useEffect(
    () => view.setPins(showPins && story ? pinsOf(story, markedId) : []),
    [view, showPins, story, markedId],
  );
  const tokens = board?.tokens;
  useEffect(() => {
    const bars = new Map<string, number>();
    for (const token of tokens ?? []) {
      const health = healthOf(token, tokenSheets);
      if (health) bars.set(token.id, health.hitPoints / health.maximum);
    }
    view.setHealth(bars);
  }, [view, tokens, tokenSheets]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(undefined), TOAST_MS);
    return () => clearTimeout(timer);
  }, [toast]);

  const onlySheet = characters?.length === 1 && !isGameMaster ? characters[0] : undefined;
  const openCharacter =
    openedId === undefined ? onlySheet : characters?.find(({ id }) => id === openedId);

  /** Whose backpack a player has at hand: the sheet that is open, or their first one. */
  const carrier = isGameMaster ? undefined : (openCharacter ?? characters?.[0]);
  const inventoryOpen =
    carrier !== undefined &&
    panel === 'characters' &&
    openCharacter?.id === carrier.id &&
    sheetPart === 'inventory';

  const closeDialog = () => setDialog(undefined);
  function openChat(open: boolean, side = sides.side) {
    setChatOpen(open);
    sides.show(side);
    setToast(undefined);
    // There is room for one of them there.
    if (open && smallScreen.matches) openPanel(undefined);
  }
  function openPanel(next: Panel | undefined) {
    if (next && smallScreen.matches) setChatOpen(false);
    setPanel(next);
    setEdited(undefined);
    setAligning(false);
    setFogOpen(false);
    setOrigin(undefined);
  }
  function openFog(open: boolean) {
    openPanel(undefined);
    setFogOpen(open);
    if (open) setSelectedId(null);
    // It would cover the map being drawn on.
    if (open && smallScreen.matches) setChatOpen(false);
  }

  function seeAsPlayer(on: boolean) {
    setAsPlayer(on);
    keepPlayerView(campaign.id, on);
    if (on) setSelectedId(null);
  }

  function changeFog(change: (sceneId: string) => Promise<void>) {
    if (!scene) return;
    fogChanges.current = fogChanges.current
      .then(() => change(scene.id))
      .catch((failure: unknown) => {
        view.dropFogDrafts();
        setRefused(errorText(failure));
      });
  }

  const act = (request: CombatMessage) => void table.send('combat', request);
  function findToken(id: string) {
    setSelectedId(id);
    view.center(id, covered());
    // There the panel covers the middle of the map.
    if (smallScreen.matches) openPanel(undefined);
  }

  function findPlace(place: StoryPlace) {
    setShowPins(true);
    view.showPlace(place, covered());
    if (place.sceneId !== scene?.id) table.view(place.sceneId);
    // There the panel covers the map.
    if (smallScreen.matches) openPanel(undefined);
  }

  const openerOf = openerFor(
    { pages: story ?? [], bestiary, compendium },
    {
      onPage: (id) => {
        if (panel !== 'story') openPanel('story');
        setPageId(id);
      },
      onEntry: (entry) => {
        // From one entry to another the way back stays the same.
        if (panel === 'compendium') return browsing.follow(entry);
        openCompendium();
        browsing.jump(entry);
      },
    },
  );

  /** Opens the compendium with the way back to the panel that is open now. */
  function openCompendium() {
    openPanel('compendium');
    if (panel === 'story' || panel === 'characters' || panel === 'token') setOrigin(panel);
  }
  const report = (failure: unknown) => setRefused(errorText(failure));
  const changeCharacter = (id: string, change: CharacterChange) =>
    api.changeCharacter(campaign.id, id, change);

  const upload = (file: File) =>
    void submit(async () => {
      const { id } = await api.addScene(campaign.id, file);
      table.view(id);
      // Without its size in the name, the grid is only a guess to be checked.
      if (!/\d\s*[x×]\s*\d/i.test(file.name)) openPanel('settings');
    });

  async function saveToken(token: Token | undefined, input: TokenInput, picture: PictureChange) {
    let id = token?.id ?? createdToken.current;
    if (id) {
      await api.updateToken(campaign.id, id, input);
    } else if (scene) {
      const position = view.middleSquare(covered());
      id = (await api.addToken(campaign.id, scene.id, { ...input, ...position })).id;
      createdToken.current = id;
    }
    if (id && picture instanceof File) await api.setTokenImage(campaign.id, id, picture);
    if (id && picture === 'original') await api.showOriginal(campaign.id, id);
    if (id && picture === null && token?.imageId) await api.removeTokenImage(campaign.id, id);
    if (id) setSelectedId(id);
    closeDialog();
  }

  async function saveCharacter(
    character: Character | undefined,
    input: CharacterInput,
    portrait: PortraitChoice | undefined,
    plays = false,
  ) {
    if (character) await api.updateCharacter(campaign.id, character.id, input);
    else {
      const { id } = await api.addCharacter(campaign.id, input);
      setOpenedId(id);
      // By now the character is there, even if its picture is refused.
      if (portrait) await api.setPortrait(campaign.id, id, portrait).catch(report);
      if (plays) await playAs(id).catch(report);
    }
    closeDialog();
  }

  async function makeCharacter(
    input: NewCharacterInput,
    portrait: PortraitChoice | undefined,
    plays = false,
  ) {
    const { id } = await api.makeCharacter(campaign.id, input);
    setOpenedId(id);
    if (portrait) await api.setPortrait(campaign.id, id, portrait).catch(report);
    if (plays) await playAs(id).catch(report);
    closeDialog();
  }

  async function playAs(id: string) {
    await api.playCharacter(campaign.id, id, { alone: playsAlone });
    setOpenedId(id);
    setPutOff(true);
    // The story goes on beside the map; without one, the sheet is what they need next.
    if (!isGameMaster && !smallScreen.matches) openPanel('characters');
    closeDialog();
  }

  /** How much of the map the open panel covers on its left; small screens have it all below. */
  function covered(): number | undefined {
    if (smallScreen.matches) return undefined;
    const panel = mapRef.current?.parentElement?.querySelector('.table-panel:not(.table-chat)');
    return panel?.getBoundingClientRect().right;
  }

  /** Something of the compendium goes to the middle of what the panel leaves of the map. */
  function place(
    add: (sceneId: string, at: Point & { readonly hidden: boolean }) => Promise<CreatedItem>,
  ) {
    if (!scene) return;
    placements.current = placements.current
      .then(async () => {
        const at = { hidden: placeHidden, ...view.middleSquare(covered()) };
        setSelectedId((await add(scene.id, at)).id);
        // There the panel covers the map.
        if (smallScreen.matches) openPanel(undefined);
      })
      .catch(report);
  }

  const placeCreature = (creatureId: string) =>
    place((sceneId, at) => api.addCreatureToken(campaign.id, sceneId, { creatureId, ...at }));
  function placeItem(item: ItemStack) {
    if (!filled) {
      return place((sceneId, at) =>
        api.addItemToken(campaign.id, sceneId, { item, insideId: null, ...at }),
      );
    }
    if (!scene) return;
    const inside = { insideId: filled.id, hidden: false, x: filled.x, y: filled.y };
    placements.current = placements.current
      .then(() => api.addItemToken(campaign.id, scene.id, { item, ...inside }))
      .then(() => undefined)
      .catch(report);
  }

  /** Everyone coins can be shared with; players know the other players' characters by name. */
  const sharers: readonly Sharer[] = isGameMaster
    ? (characters ?? []).map(({ id, name, ownerId }) => ({
        ...{ id, name },
        isUsual: ownerId !== null || party.length === 0,
      }))
    : party.map(({ id, name }) => ({ id, name, isUsual: true }));

  /** An item of the map goes to the only character it can, or to the one who is chosen. */
  function take(token: Token, part: TakenPart = 'item') {
    const [first, ...others] = characters ?? [];
    if (first && others.length === 0) takeWith(token, part, first.id);
    else setDialog({ kind: 'take', token, part, shares: false });
  }
  function takeWith(
    { id: tokenId }: Token,
    part: TakenPart,
    characterId: string,
    among: readonly string[] = [],
  ) {
    // What was wrong before may be right now, such as the distance.
    setRefused(undefined);
    table.send('take', { tokenId, characterId, part, among: [...among] });
  }
  /** The game master gives to whom they choose; a player takes first, and then shares. */
  function shareFrom(token: Token) {
    const [first, ...others] = characters ?? [];
    if (isGameMaster) setDialog({ kind: 'share', token });
    else if (first && others.length === 0) setDialog({ kind: 'share', token, holder: first });
    else setDialog({ kind: 'take', token, part: 'coins', shares: true });
  }
  function share(token: Token | undefined, id: string, among: readonly string[], coins: Purse) {
    closeDialog();
    if (token) return takeWith(token, 'coins', id, among);
    setRefused(undefined);
    table.send('share', { characterId: id, coins, among: [...among] });
  }

  /** Asks how many first, when there are more, and where to, when there is a choice. */
  function drop(character: Character, held: KitItem, landing?: Landing) {
    const takers = landing ? [] : takersNear(character);
    if (held.quantity > 1 || takers.length > 0) {
      setDialog({ kind: 'drop', character, held, landing, takers });
    } else dropSome(character, held, 1, goalOf(landing));
  }
  function dropSome(character: Character, held: KitItem, quantity: number, to: DropMessage['to']) {
    setRefused(undefined);
    table.send('drop', { characterId: character.id, itemId: held.id, quantity, to });
  }
  /** The game master knows whose each token is, and players which ones they play. */
  const tokensOf = ({ id }: Character) =>
    board?.tokens.filter((token) =>
      isGameMaster
        ? token.characterId === id
        : token.ownerId === account.id && (token.characterId ?? id) === id,
    ) ?? [];
  /** Whether a token takes what a character lets go of: an open chest or someone else does. */
  function takesFrom({ id }: Character, { open, characterId }: Token): boolean | undefined {
    if (open !== null) return open || isGameMaster;
    return characterId === null || characterId === id ? undefined : true;
  }
  const takersNear = (character: Character) => {
    const theirs = tokensOf(character);
    return (board?.tokens ?? []).filter(
      (token) =>
        token.insideId === null &&
        takesFrom(character, token) &&
        theirs.some((one) => areBeside(one, token)),
    );
  };
  /** An item goes from a sheet to the map: as far as they reach, or anywhere for the game master. */
  function carry(character: Character, held: KitItem, byTouch: boolean): Drag | undefined {
    const theirs = tokensOf(character).map(({ id }) => id);
    if (!theirs[0] || held.quantity < 1) return undefined;
    let landing: Landing | undefined;
    view.startCarrying({
      beside: isGameMaster ? undefined : theirs,
      takes: (token) => takesFrom(character, token),
    });
    if (!isGameMaster) view.bringIntoSight(theirs[0], covered(), byTouch ? TOUCH_SQUARE : 0);
    return {
      onMove: (point, free) => {
        landing = view.carryTo(point, free);
        if (!landing || 'place' in landing) return { lands: landing !== undefined };
        const { token, takes } = landing;
        const { closed, giveTo, storeIn } = copy.dropping;
        const say = !takes ? closed : token.open === null ? giveTo : storeIn;
        return { lands: takes, hint: say(token.name) };
      },
      onEnd: (dropped) => {
        view.stopCarrying();
        if (dropped && goalOf(landing)) drop(character, held, landing);
      },
    };
  }

  function openContainer(token: Token, open: boolean) {
    setRefused(undefined);
    table.send('open', { tokenId: token.id, open });
    // Whoever opens a chest wants to see what is in it.
    if (open && !tokenSheetOpen) openPanel('token');
  }
  function putInside(token: Token, container: Token) {
    void submit(async () => {
      await api.putInside(campaign.id, token.id, container.id);
      setSelectedId(container.id);
    });
  }

  async function hurtToken(tokenId: string, change: HitPointChange) {
    if (!table.send('health', { tokenId, change })) throw new ApiError('server-error');
  }

  function editToken(token: Token | undefined) {
    createdToken.current = undefined;
    setDialog({ kind: 'token', token });
  }

  const receiver =
    characters?.find(({ id }) => id === receiverId) ?? openCharacter ?? characters?.[0];
  /** The same sheet, on its own panel or on the one of its token. */
  const sheetOf = (character: Character) => ({
    ...{ campaign, character, compendium, rolls, connected, openerOf },
    ...{ part: sheetPart, onPart: setSheetPart },
    calls: callsInCampaign(campaign.id, character.id),
    onEdit: () => setDialog({ kind: 'character', character }),
    onHitPoints: (change: HitPointChange) => api.changeHitPoints(campaign.id, character.id, change),
    onChange: (change: CharacterChange) => changeCharacter(character.id, change),
    onFailure: report,
    onFind: (shelf: 'items' | 'spells') => {
      openCompendium();
      setReceiverId(character.id);
      browsing.showShelf(shelf);
    },
    onShareCoins: sharers.some(({ id }) => id !== character.id)
      ? () => setDialog({ kind: 'share', holder: character })
      : undefined,
    ...(connected &&
      tokensOf(character).length > 0 && {
        onDrop: (held: KitItem) => drop(character, held),
        onGrab: (held: KitItem, byTouch: boolean) => carry(character, held, byTouch),
      }),
  });

  const isFighting = combat?.combatants.some(({ tokenId }) => tokenId === selected?.id) ?? false;
  const { members } = campaign;
  const backTo = campaign.table?.plays ? copy.tables.backTo(campaign.table.name) : campaign.name;
  const problem = error ?? refused;
  const classes = [
    'table',
    panel && !isAligning && (panel !== 'token' || tokenSheetOpen) && 'table-with-panel',
    chatOpen && 'table-with-chat',
  ];
  return (
    <main className={classes.filter(Boolean).join(' ')}>
      <div
        ref={mapRef}
        className="table-map"
        role="application"
        aria-label={text.map}
        tabIndex={0}
      />

      <header className="table-bar">
        <Link
          className="icon-button"
          to={campaign.table?.plays ? `/tables/${campaign.table.id}` : `/campaigns/${campaign.id}`}
          aria-label={backTo}
          title={backTo}
        >
          <ArrowLeft aria-hidden />
        </Link>
        <h1>{scene?.name ?? campaign.name}</h1>
        <ul className="table-people">
          {members
            .filter(({ userId }) => online?.has(userId))
            .map((member) => (
              <li key={member.userId} title={member.displayName}>
                <Avatar name={member.displayName} looks={member} />
                <span className="visually-hidden">{member.displayName}</span>
              </li>
            ))}
        </ul>
      </header>

      <div className="table-notices">
        {reconnecting && (
          <p className="table-notice" role="status">
            {copy.group.reconnecting}
          </p>
        )}
        {isAligning && (
          <p className="table-notice" role="status">
            {text.aligning}
            <button type="button" className="button" onClick={() => setAligning(false)}>
              {copy.common.cancel}
            </button>
          </p>
        )}
        {activeFogTool && (
          <p className="table-notice" role="status">
            {copy.fog.hints[activeFogTool.shape]}
            <button type="button" className="button" onClick={() => setFogOpen(false)}>
              {copy.fog.done}
            </button>
          </p>
        )}
        {board && !isAligning && !activeFogTool && (
          <TurnNotice board={board} isGameMaster={isGameMaster} connected={connected} onAct={act} />
        )}
        {/* During a fight in front of everyone, whose turn it is matters more. */}
        {asPlayer && scene && !isAligning && !activeFogTool && (
          <p className="table-notice">
            <VenetianMask aria-hidden />
            {text.asPlayer}
            <button type="button" className="button" onClick={() => seeAsPlayer(false)}>
              {text.asMaster}
            </button>
          </p>
        )}
        {isGameMaster &&
          !asPlayer &&
          scene &&
          !isAligning &&
          !activeFogTool &&
          !(isShown && combat) && (
            <p className={isShown ? 'table-notice table-notice-shown' : 'table-notice'}>
              {isShown ? <Eye aria-hidden /> : <EyeOff aria-hidden />}
              {isShown ? text.shown : text.private}
              {!isShown && (
                <button
                  type="button"
                  className="button button-primary"
                  disabled={busy}
                  onClick={() => void submit(() => api.showScene(campaign.id, scene.id))}
                >
                  {text.show}
                </button>
              )}
            </p>
          )}
        {problem && (
          <p className="table-notice form-error" role="alert">
            {problem}
            <button
              type="button"
              className="icon-button"
              aria-label={copy.common.close}
              onClick={() => {
                clearError();
                setRefused(undefined);
              }}
            >
              <X aria-hidden />
            </button>
          </p>
        )}
      </div>

      {board === null && (
        <div className="table-empty">
          <h2>{isGameMaster ? text.emptyTitle : text.waitingTitle}</h2>
          <p>{isGameMaster ? text.emptyBody : text.waitingBody}</p>
          {isGameMaster && <UploadMap uploading={busy} onUpload={upload} />}
        </div>
      )}
      {(board === undefined || (scene && map === 'loading')) && (
        <p className="table-empty muted" role="status">
          {text.opening}
        </p>
      )}
      {scene && map === 'failed' && (
        <div className="table-empty" role="alert">
          <p>{text.failed}</p>
          <button type="button" className="button" onClick={() => view.retry()}>
            {copy.common.retry}
          </button>
        </div>
      )}

      <nav className="table-tools" aria-label={text.tools}>
        {isGameMaster && scene && (
          <>
            <ToolButton
              icon={Images}
              label={copy.scenes.title}
              pressed={panel === 'scenes' || panel === 'settings'}
              onClick={() => openPanel(panel === 'scenes' ? undefined : 'scenes')}
            />
            <ToolButton
              icon={CloudFog}
              label={copy.fog.title}
              pressed={isFogging}
              onClick={() => openFog(!isFogging)}
            />
            <ToolButton
              icon={VenetianMask}
              label={text.seeAsPlayer}
              pressed={asPlayer}
              onClick={() => seeAsPlayer(!asPlayer)}
            />
          </>
        )}
        {scene && (
          <>
            <ToolButton
              icon={Users}
              label={copy.tokens.title}
              pressed={panel === 'tokens'}
              onClick={() => openPanel(panel === 'tokens' ? undefined : 'tokens')}
            />
            <ToolButton
              icon={Swords}
              label={copy.combat.title}
              pressed={panel === 'combat'}
              onClick={() => openPanel(panel === 'combat' ? undefined : 'combat')}
            />
          </>
        )}
        <ToolButton
          icon={ScrollText}
          label={copy.characters.title}
          pressed={panel === 'characters' && !inventoryOpen}
          onClick={() => {
            openPanel(panel === 'characters' && !inventoryOpen ? undefined : 'characters');
            if (inventoryOpen) setSheetPart('sheet');
          }}
        />
        {carrier && (
          <ToolButton
            icon={Backpack}
            label={copy.inventory.title}
            pressed={inventoryOpen}
            onClick={() => {
              openPanel(inventoryOpen ? undefined : 'characters');
              setOpenedId(carrier.id);
              setSheetPart(inventoryOpen ? 'sheet' : 'inventory');
            }}
          />
        )}
        <ToolButton
          icon={Library}
          label={copy.compendium.title}
          pressed={panel === 'compendium'}
          onClick={() => openPanel(panel === 'compendium' ? undefined : 'compendium')}
        />
        {isGameMaster && (
          <ToolButton
            icon={BookOpen}
            label={copy.story.title}
            pressed={panel === 'story'}
            onClick={() => openPanel(panel === 'story' ? undefined : 'story')}
          />
        )}
        <ToolButton
          icon={MessageCircle}
          label={unread ? `${copy.chat.title}: ${copy.chat.unread(unread)}` : copy.chat.title}
          pressed={chatOpen}
          badge={unread}
          onClick={() => openChat(!chatOpen)}
        />
      </nav>
      {scene && (
        <div className="table-zoom">
          <ToolButton icon={Plus} label={text.zoomIn} onClick={() => view.zoomBy(1.4)} />
          <ToolButton icon={Minus} label={text.zoomOut} onClick={() => view.zoomBy(1 / 1.4)} />
          <ToolButton icon={Maximize} label={text.fit} onClick={() => view.reset()} />
        </div>
      )}

      {panel === 'scenes' && scenes && (
        <TablePanel title={copy.scenes.title} onClose={() => openPanel(undefined)}>
          <ScenesPanel
            list={scenes}
            viewedId={scene?.id}
            blurred={playsAlone}
            onView={table.view}
            onAdjust={() => openPanel('settings')}
            onOrder={(sceneIds) => {
              if (!busy) void submit(() => api.orderScenes(campaign.id, sceneIds));
            }}
            uploading={busy}
            onUpload={upload}
          />
        </TablePanel>
      )}
      {settingsOpen && draft && !isAligning && (
        <TablePanel title={copy.sceneSettings.title} onClose={() => openPanel(undefined)}>
          <SceneSettings
            key={scene.imageId}
            scene={scene}
            draft={draft}
            onDraft={(input) => setEdited({ imageId: scene.imageId, input })}
            onAlign={() => setAligning(true)}
            onSave={async (input) => {
              await api.updateScene(campaign.id, scene.id, input);
              openPanel(undefined);
            }}
            onReplace={(file) => api.replaceMap(campaign.id, scene.id, file)}
            onRemove={() => setDialog({ kind: 'remove-scene' })}
          />
        </TablePanel>
      )}
      {panel === 'tokens' && board && (
        <TablePanel title={copy.tokens.title} onClose={() => openPanel(undefined)}>
          <TokensPanel
            tokens={board.tokens.filter(
              (token) => token.insideId === null && !(asPlayer && isSurprise(board.scene, token)),
            )}
            selectedId={selected?.id}
            onSelect={findToken}
            onCreate={isGameMaster ? () => editToken(undefined) : undefined}
          />
        </TablePanel>
      )}

      {panel === 'combat' && board && (
        <TablePanel
          title={copy.combat.title}
          className="table-panel-wide"
          onClose={() => openPanel(undefined)}
        >
          <CombatPanel
            board={board}
            isGameMaster={isGameMaster}
            connected={connected}
            onAct={act}
            healthOf={(token) => healthOf(token, tokenSheets)}
            onFind={findToken}
            onEnd={() => setDialog({ kind: 'end-combat' })}
          />
        </TablePanel>
      )}

      {panel === 'characters' && (
        <TablePanel
          title={copy.characters.title}
          className="table-panel-tall"
          onClose={() => openPanel(undefined)}
        >
          {openCharacter ? (
            <CharacterSheet
              key={openCharacter.id}
              {...sheetOf(openCharacter)}
              onBack={() => setOpenedId(null)}
            />
          ) : (
            <CharactersPanel
              campaign={campaign}
              characters={characters}
              onOpen={setOpenedId}
              onCreate={() => setDialog({ kind: 'character', character: undefined })}
              onBring={() => setDialog({ kind: 'bring-character' })}
              onChoose={
                playsAlone || (!isGameMaster && heroes && heroes.length > 0)
                  ? () => setDialog({ kind: 'choose-hero' })
                  : undefined
              }
            />
          )}
        </TablePanel>
      )}
      {panel === 'compendium' && (
        <TablePanel
          // Another page starts at its top.
          key={browsing.entry?.id ?? browsing.shelf}
          title={copy.compendium.title}
          className="table-panel-tall"
          onClose={() => openPanel(undefined)}
        >
          <CompendiumPanel
            campaign={campaign}
            browsing={browsing}
            bestiary={bestiary}
            compendium={compendium}
            characters={characters ?? []}
            receiver={receiver}
            onReceiver={setReceiverId}
            onChangeCharacter={changeCharacter}
            onFailure={report}
            origin={
              origin && {
                label: origin === 'story' ? copy.story.backToPage : copy.compendium.backToSheet,
                onReturn: () => openPanel(origin),
              }
            }
            rolls={rolls}
            connected={connected}
            openerOf={openerOf}
            onPlace={scene && placeCreature}
            onPlaceItem={isGameMaster && scene ? placeItem : undefined}
            container={
              filled && {
                name: filled.name,
                count: board?.tokens.filter(({ insideId }) => insideId === filled.id).length ?? 0,
              }
            }
            placeHidden={placeHidden}
            onPlaceHidden={setPlaceHidden}
          />
        </TablePanel>
      )}
      {panel === 'story' && (
        <TablePanel
          title={copy.story.title}
          className="table-panel-tall table-panel-page"
          onClose={() => openPanel(undefined)}
        >
          <StoryPanel
            spoilers={
              playsAlone
                ? {
                    revealed,
                    onReveal: (written) => setRevealed((before) => new Set(before).add(written)),
                  }
                : undefined
            }
            campaignId={campaign.id}
            story={story}
            openPage={openPage}
            onOpen={setPageId}
            scenes={scenes}
            sceneId={scene?.id}
            newPlace={() => {
              if (!scene) return undefined;
              const { x, y } = view.middleSquare(covered());
              setShowPins(true);
              return { sceneId: scene.id, x: x + 0.5, y: y + 0.5 };
            }}
            onFind={findPlace}
            showPins={showPins}
            onShowPins={setShowPins}
            openerOf={openerOf}
            rolls={rolls}
            onSay={(message) => table.send('say', { text: message, to: 'everyone' })}
            connected={connected}
            marksMissing={bestiary.monsters !== undefined && compendium.srd !== undefined}
          />
        </TablePanel>
      )}
      {tokenSheetOpen && selected && (
        <TablePanel
          key={selected.id}
          title={isGameMaster ? copy.tokens.sheet : selected.name}
          className="table-panel-tall"
          onClose={() => openPanel(undefined)}
        >
          {selectedCharacter ? (
            <CharacterSheet
              {...sheetOf(selectedCharacter)}
              onBack={() => {
                setOpenedId(null);
                openPanel('characters');
              }}
            />
          ) : selectedStack && selectedItem ? (
            <ItemTokenSheet
              token={selected}
              stack={selectedStack}
              item={selectedItem}
              onStack={(input) => api.setTokenStack(campaign.id, selected.id, input)}
              onCoins={(coins) => api.setTokenCoins(campaign.id, selected.id, coins)}
              connected={connected}
              openerOf={openerOf}
              onRoll={(formula) =>
                void rolls.roll({ formula, label: selectedItem.name, secret: true })
              }
              rollTitle={copy.compendium.secretRoll}
              onShareCoins={
                isContainer && connected && sharers.length > 0
                  ? () => shareFrom(selected)
                  : undefined
              }
              container={outer && { name: outer.name, onBack: () => setSelectedId(outer.id) }}
            >
              {isContainer && (
                <ContainerView
                  container={selected}
                  contents={contents}
                  onTake={connected && sharers.length > 0 ? take : undefined}
                  onShare={undefined}
                  actions={{
                    onOpen: (open) => openContainer(selected, open),
                    onSelect: setSelectedId,
                    onFill: () => {
                      openCompendium();
                      browsing.showShelf('items');
                    },
                  }}
                />
              )}
            </ItemTokenSheet>
          ) : isContainer ? (
            <ContainerView
              container={selected}
              contents={contents}
              onTake={connected && characters?.length ? take : undefined}
              onShare={
                connected && characters?.length && sharers.length > 1
                  ? () => shareFrom(selected)
                  : undefined
              }
            />
          ) : (
            <CreatureSheet
              campaign={campaign}
              creature={selectedCreature}
              emblem={<TokenDisc {...lookOf(selected)} />}
              rolls={rolls}
              connected={connected}
              openerOf={openerOf}
              token={{
                id: selected.id,
                name: selected.name,
                health: selectedHealth,
                isSecret: !isShown || selected.hidden,
                onHitPoints: (change) => hurtToken(selected.id, change),
              }}
            />
          )}
        </TablePanel>
      )}
      {chatOpen && (
        <TablePanel title={copy.chat.title} className="table-chat" onClose={() => openChat(false)}>
          <ChatPanel
            campaign={campaign}
            chat={table.chat}
            findSpell={compendium.findSpell}
            loadEarlier={table.loadEarlier}
            rolls={{
              ...rolls,
              // The dice that were written lie on the table already.
              roll: (roll) =>
                hand.isDraft ? (diceRef.current?.throwForMe() ?? false) : rolls.roll(roll),
            }}
            connected={connected}
            sides={{
              ...sides,
              show: (side) => {
                sides.show(side);
                setToast(undefined);
              },
            }}
          />
        </TablePanel>
      )}

      <div role="status">
        {toast && (
          <button
            type="button"
            className="table-toast"
            onClick={() => openChat(true, sideOf(toast.to))}
          >
            <Message message={toast} members={members} />
          </button>
        )}
      </div>

      {isFogging && (
        <FogBar
          fog={scene.fog}
          tool={fogTool}
          onTool={setFogTool}
          connected={connected}
          onUndo={() => changeFog((sceneId) => api.undoFog(campaign.id, sceneId))}
          onEverything={(reveals) =>
            changeFog((sceneId) =>
              api.addFogArea(campaign.id, sceneId, { reveals, points: wholeMap(scene) }),
            )
          }
          onTurn={(on) => changeFog((sceneId) => api.setFog(campaign.id, sceneId, on))}
        />
      )}
      {isGameMaster && selected && !isAligning && !isFogging && (
        <div className="token-bar" role="toolbar" aria-label={copy.tokens.selected}>
          <strong>{selected.name}</strong>
          {hasSheet && (
            <button
              type="button"
              className="token-health"
              aria-pressed={tokenSheetOpen}
              title={copy.tokens.openSheet}
              onClick={() => openPanel(tokenSheetOpen ? undefined : 'token')}
            >
              {selectedHealth ? <Heart aria-hidden /> : <ScrollText aria-hidden />}
              <span className="visually-hidden">{copy.tokens.openSheet}: </span>
              {selectedHealth && `${selectedHealth.hitPoints}/${selectedHealth.maximum}`}
            </button>
          )}
          <ToolButton icon={Pencil} label={copy.tokens.edit} onClick={() => editToken(selected)} />
          <ToolButton
            icon={selected.hidden ? Eye : EyeOff}
            label={selected.hidden ? copy.tokens.reveal : copy.tokens.hide}
            disabled={busy}
            onClick={() =>
              void submit(() =>
                api.updateToken(campaign.id, selected.id, {
                  ...inputOf(selected),
                  hidden: !selected.hidden,
                }),
              )
            }
          />
          {isContainer && (
            <ToolButton
              icon={selected.open ? Package : PackageOpen}
              label={selected.open ? copy.tokens.close : copy.tokens.open}
              disabled={!connected}
              onClick={() => openContainer(selected, !selected.open)}
            />
          )}
          {isItem && outer && (
            <ToolButton
              icon={PackageMinus}
              label={copy.tokens.takeOut}
              disabled={busy}
              onClick={() => void submit(() => api.putInside(campaign.id, selected.id, null))}
            />
          )}
          {isItem && !outer && !isContainer && containers.length > 0 && (
            <ToolButton
              icon={PackagePlus}
              label={
                containers.length === 1
                  ? copy.tokens.putInto(containers[0]!.name)
                  : copy.tokens.putInside
              }
              disabled={busy}
              onClick={() =>
                containers.length === 1
                  ? putInside(selected, containers[0]!)
                  : setDialog({ kind: 'put-inside', token: selected })
              }
            />
          )}
          {isItem ? (
            contents.length === 0 &&
            characters &&
            characters.length > 0 && (
              <ToolButton
                icon={Backpack}
                label={
                  characters.length === 1
                    ? copy.tokens.giveTo(characters[0]!.name)
                    : copy.tokens.give
                }
                disabled={!connected}
                onClick={() => take(selected)}
              />
            )
          ) : (
            <ToolButton
              icon={Swords}
              label={isFighting ? copy.combat.leave : copy.combat.enter}
              pressed={isFighting}
              disabled={!connected}
              onClick={() =>
                act(
                  isFighting
                    ? { kind: 'remove', tokenId: selected.id }
                    : { kind: 'add', tokenIds: [selected.id] },
                )
              }
            />
          )}
          <ToolButton
            icon={Copy}
            label={copy.tokens.duplicate}
            disabled={busy}
            onClick={() =>
              void submit(async () => {
                setSelectedId((await api.duplicateToken(campaign.id, selected.id)).id);
              })
            }
          />
          <ToolButton
            icon={Trash2}
            label={copy.tokens.remove}
            onClick={() => setDialog({ kind: 'remove-token', token: selected })}
          />
        </div>
      )}

      {!isGameMaster && isContainer && selected && (
        <div className="token-bar" role="toolbar" aria-label={copy.tokens.selected}>
          <strong>{selected.name}</strong>
          {selected.open ? (
            <button
              type="button"
              className="button button-primary"
              aria-pressed={tokenSheetOpen}
              onClick={() => openPanel(tokenSheetOpen ? undefined : 'token')}
            >
              <PackageOpen aria-hidden />
              {copy.tokens.lookInside}
            </button>
          ) : selected.takeable ? (
            <button
              type="button"
              className="button button-primary"
              disabled={!connected}
              onClick={() => openContainer(selected, true)}
            >
              <PackageOpen aria-hidden />
              {copy.tokens.open}
            </button>
          ) : (
            <span className="token-locked">
              <Lock aria-hidden />
              {copy.tokens.locked}
            </span>
          )}
        </div>
      )}
      {!isGameMaster &&
        selected?.takeable &&
        !isContainer &&
        characters &&
        characters.length > 0 && (
          <div className="token-bar" role="toolbar" aria-label={copy.tokens.selected}>
            <strong>{selected.name}</strong>
            <button
              type="button"
              className="button button-primary"
              disabled={!connected}
              onClick={() => take(selected)}
            >
              <Hand aria-hidden />
              {copy.tokens.take}
            </button>
          </div>
        )}

      <DiceLayer
        ref={diceRef}
        rolling={table.rolling}
        watches={rolls.choice.dice !== 'off'}
        onSettled={table.settle}
        hand={hand.hand}
        takesFocus={!hand.isDraft}
        covered={smallScreen.matches && (panel !== undefined || chatOpen)}
        connected={connected}
        onThrow={hand.throwHand}
        onPutAway={hand.putAway}
      />

      {dialog?.kind === 'take' && (
        <TakerDialog
          itemName={dialog.token.name}
          characters={characters ?? []}
          onClose={closeDialog}
          onChoose={(characterId) => {
            const { token, part, shares } = dialog;
            const holder = shares && characters?.find(({ id }) => id === characterId);
            if (holder) return setDialog({ kind: 'share', token, holder });
            takeWith(token, part, characterId);
            closeDialog();
          }}
        />
      )}
      {dialog?.kind === 'share' && (
        <ShareDialog
          coins={dialog.token?.coins ?? dialog.holder?.state.coins ?? emptyPurse()}
          holder={dialog.holder}
          isWhole={dialog.token !== undefined}
          people={sharers}
          onShare={(id, among, coins) => share(dialog.token, id, among, coins)}
          onClose={closeDialog}
        />
      )}
      {dialog?.kind === 'drop' && (
        <DropDialog
          itemName={dialog.held.item.name}
          most={dialog.held.quantity}
          takers={dialog.takers}
          taker={dialog.landing && 'token' in dialog.landing ? dialog.landing.token : undefined}
          onDrop={(quantity, taker) => {
            const { character, held, landing } = dialog;
            const to = taker ? { tokenId: taker.id } : goalOf(landing);
            dropSome(character, held, quantity, to);
            closeDialog();
          }}
          onClose={closeDialog}
        />
      )}
      {dialog?.kind === 'put-inside' && (
        <ContainerDialog
          itemName={dialog.token.name}
          containers={containers}
          onChoose={(container) => {
            putInside(dialog.token, container);
            closeDialog();
          }}
          onClose={closeDialog}
        />
      )}
      {dialog?.kind === 'token' && (
        <TokenForm
          token={dialog.token}
          members={members}
          characters={characters ?? []}
          creatureName={bestiary.find(dialog.token?.creatureId ?? null)?.name}
          pictureOf={bestiary.pictureOf}
          itemPicture={
            dialog.token?.item
              ? compendium.pictureOfStack(dialog.token.item, dialog.token.open === true)
              : undefined
          }
          holdsSomething={
            dialog.token !== undefined &&
            (board?.tokens.some(({ insideId }) => insideId === dialog.token?.id) ?? false)
          }
          onClose={closeDialog}
          onSave={(input, picture) => saveToken(dialog.token, input, picture)}
        />
      )}
      {dialog?.kind === 'remove-token' && (
        <ConfirmDialog
          title={copy.tokenRemoval.title(dialog.token.name)}
          body={
            board?.tokens.some(({ insideId }) => insideId === dialog.token.id)
              ? copy.tokenRemoval.bodyWithContents
              : copy.tokenRemoval.body
          }
          confirm={copy.tokenRemoval.confirm}
          onClose={closeDialog}
          onConfirm={async () => {
            await api.removeToken(campaign.id, dialog.token.id);
            closeDialog();
          }}
        />
      )}
      {dialog?.kind === 'character' && !dialog.character && !dialog.byHand && (
        <Suspense>
          <CreationDialog
            campaign={campaign}
            onCreate={(input, portrait) => makeCharacter(input, portrait, dialog.plays)}
            onByHand={() => setDialog({ ...dialog, byHand: true })}
            onClose={closeDialog}
          />
        </Suspense>
      )}
      {dialog?.kind === 'character' && (dialog.character || dialog.byHand) && (
        <CharacterForm
          campaign={campaign}
          character={dialog.character}
          onClose={closeDialog}
          onSave={(input, portrait) =>
            saveCharacter(dialog.character, input, portrait, dialog.plays)
          }
          onRemove={() => {
            const { character } = dialog;
            if (character) setDialog({ kind: 'remove-character', character });
          }}
        />
      )}
      {asksHero && heroes && characters && (
        <HeroPicker
          campaign={campaign}
          heroes={heroes}
          characters={characters}
          alone={playsAlone}
          onPlay={playAs}
          onCreate={() => setDialog({ kind: 'character', character: undefined, plays: true })}
          onBring={() => setDialog({ kind: 'bring-character', plays: true })}
          onClose={() => {
            setPutOff(true);
            closeDialog();
          }}
        />
      )}
      {dialog?.kind === 'bring-character' && (
        <BringDialog
          campaign={campaign}
          onClose={closeDialog}
          onBrought={async (id) => {
            setOpenedId(id);
            if (dialog.plays) await playAs(id).catch(report);
            closeDialog();
          }}
        />
      )}
      {dialog?.kind === 'remove-character' && (
        <ConfirmDialog
          title={copy.sheetRemoval.title(dialog.character.name)}
          body={copy.sheetRemoval.body}
          confirm={copy.sheetRemoval.confirm}
          onClose={closeDialog}
          onConfirm={async () => {
            await api.removeCharacter(campaign.id, dialog.character.id);
            closeDialog();
          }}
        />
      )}
      {dialog?.kind === 'end-combat' && (
        <ConfirmDialog
          title={copy.combatEnd.title}
          body={copy.combatEnd.body}
          confirm={copy.combatEnd.confirm}
          onClose={closeDialog}
          onConfirm={async () => {
            act({ kind: 'end' });
            closeDialog();
          }}
        />
      )}
      {dialog?.kind === 'remove-scene' && scene && (
        <ConfirmDialog
          title={copy.sceneRemoval.title(scene.name)}
          body={copy.sceneRemoval.body}
          confirm={copy.sceneRemoval.confirm}
          onClose={closeDialog}
          onConfirm={async () => {
            await api.removeScene(campaign.id, scene.id);
            closeDialog();
            openPanel(undefined);
          }}
        />
      )}
    </main>
  );
}

interface TablePanelProps {
  readonly title: string;
  readonly className?: string;
  readonly onClose: () => void;
  readonly children: ReactNode;
}

function TablePanel({ title, className = '', onClose, children }: TablePanelProps) {
  return (
    <section className={`table-panel ${className}`} aria-label={title}>
      <header className="group-header">
        <h2>{title}</h2>
        <button
          type="button"
          className="icon-button"
          aria-label={copy.common.close}
          onClick={onClose}
        >
          <X aria-hidden />
        </button>
      </header>
      {children}
    </section>
  );
}
