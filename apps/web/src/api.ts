import type { CharacterChange, HitPointChange, Item, Language, LevelUp, Purse } from '@app/dnd5e';
import type {
  Account,
  CampaignDetail,
  CampaignInput,
  CampaignSummary,
  CharacterInput,
  CreatureInput,
  CreatureTokenInput,
  ItemTokenInput,
  ChatPage,
  ChatSide,
  CreatedItem,
  Crop,
  ErrorCode,
  FogArea,
  InvitePreview,
  JoinedTable,
  JoinRequestInput,
  Gallery,
  NewCharacterInput,
  GalleryChoice,
  GalleryQuery,
  GuidedCharacterInput,
  HomeCharacter,
  HomeCharacterInput,
  LanguageInput,
  LevelGain,
  LoginInput,
  NewCreatureInput,
  NewItemInput,
  NewTableInput,
  NewTokenInput,
  OwnProfile,
  OwnRequest,
  PictureKind,
  PlayInput,
  PreferencesInput,
  Profile,
  ProfileInput,
  PublicTable,
  PublicTables,
  ReadyCampaignSummary,
  RegisterInput,
  RolesInput,
  SavedCharacterInput,
  SceneInput,
  SeatInput,
  StoryPageInput,
  StoryPlace,
  SuggestedPortrait,
  TableAccess,
  TableDetail,
  TableInput,
  TableSeat,
  TableSummary,
  Token,
  TokenInput,
  TokenStackInput,
} from '@app/shared';
import { IMAGE_BYTES_MAX, IMAGE_TYPES, isErrorCode, sceneNameFrom } from '@app/shared';
import type { PortraitChoice } from './characters/PortraitPicker.js';
import { copy } from './copy.js';

export class ApiError extends Error {
  constructor(readonly code: ErrorCode) {
    super(copy.errors[code]);
  }
}

/** The sentence to show for anything a request can throw. */
export function errorText(error: unknown): string {
  return error instanceof ApiError ? error.message : copy.errors['server-error'];
}

const sessionEndListeners = new Set<() => void>();

/** Calls back when the server says nobody is signed in. Returns how to stop listening. */
export function onSessionEnd(listener: () => void): () => void {
  sessionEndListeners.add(listener);
  return () => void sessionEndListeners.delete(listener);
}

type Method = 'GET' | 'POST' | 'PUT' | 'DELETE';

async function request<T>(method: Method, path: string, body?: unknown): Promise<T> {
  const isFile = body instanceof File;
  const response = await fetch(`/api${path}`, {
    method,
    // The server takes changes only as JSON or as an image, even when there is no body.
    ...(method === 'GET'
      ? {}
      : { headers: { 'content-type': isFile ? body.type : 'application/json' } }),
    ...(body === undefined ? {} : { body: isFile ? body : JSON.stringify(body) }),
  });
  if (response.status === 204) return undefined as T;
  if (!response.ok) throw await failureOf(response);
  return (await response.json()) as T;
}

async function failureOf(response: Response): Promise<ApiError> {
  const data: unknown = await response.json().catch(() => undefined);
  const code = (data as { error?: unknown } | undefined)?.error;
  if (code === 'signed-out') sessionEndListeners.forEach((listener) => listener());
  return new ApiError(isErrorCode(code) ? code : 'server-error');
}

/** Refuses a file here when the server would, without sending it first. */
export function checkImage(file: File): File {
  if (!IMAGE_TYPES.some((type) => type === file.type)) throw new ApiError('image-invalid');
  if (file.size > IMAGE_BYTES_MAX) throw new ApiError('image-too-large');
  return file;
}

export interface PublicTablesFilter {
  readonly search: string;
  /** Undefined for any. */
  readonly language: Language | undefined;
  /** How one joins; undefined for any way. */
  readonly access: Exclude<TableAccess, 'private'> | undefined;
  /** Only tables with a seat left. */
  readonly free: boolean;
  readonly page: number;
}

/** Sends a file or the name of a suggested one, with the square of it to show. */
async function sendPortrait(path: string, choice: PortraitChoice): Promise<void> {
  const { crop } = choice;
  if ('look' in choice) {
    const suggested: SuggestedPortrait = { look: choice.look, crop };
    return request<void>('PUT', `${path}/suggested`, suggested);
  }
  const query = new URLSearchParams({ x: `${crop.x}`, y: `${crop.y}`, size: `${crop.size}` });
  return request<void>('PUT', `${path}?${query}`, checkImage(choice.file));
}

export const api = {
  me: () => request<Account>('GET', '/auth/me'),
  register: (input: RegisterInput) => request<Account>('POST', '/auth/register', input),
  signIn: (input: LoginInput) => request<Account>('POST', '/auth/login', input),
  signOut: () => request<void>('POST', '/auth/logout'),
  changeLanguage: (input: LanguageInput) => request<Account>('PUT', '/auth/me/language', input),
  profile: () => request<OwnProfile>('GET', '/profiles/me'),
  profileOf: (userId: string) => request<Profile>('GET', `/profiles/${userId}`),
  updateProfile: (input: ProfileInput) => request<OwnProfile>('PUT', '/profiles/me', input),
  setPreferences: (input: PreferencesInput) =>
    request<OwnProfile>('PUT', '/profiles/me/preferences', input),
  setAvatar: async (file: File) =>
    request<OwnProfile>('PUT', '/profiles/me/avatar', checkImage(file)),
  suggestAvatar: (look: string) =>
    request<OwnProfile>('PUT', '/profiles/me/avatar/suggested', { look }),
  removeAvatar: () => request<OwnProfile>('DELETE', '/profiles/me/avatar'),
  /** Copies a character to the profile, or copies it again. */
  saveCharacter: (characterId: string) =>
    request<OwnProfile>('PUT', `/profiles/me/characters/${characterId}`),
  addHomeCharacter: (input: HomeCharacterInput) =>
    request<CreatedItem>('POST', '/home-characters', input),
  makeHomeCharacter: (input: GuidedCharacterInput) =>
    request<CreatedItem>('POST', '/home-characters/guided', input),
  homeCharacter: (id: string) => request<HomeCharacter>('GET', `/home-characters/${id}`),
  updateHomeCharacter: (id: string, input: HomeCharacterInput) =>
    request<void>('PUT', `/home-characters/${id}`, input),
  levelUpAtHome: (id: string, choice: LevelUp) =>
    request<LevelGain>('POST', `/home-characters/${id}/level`, choice),
  changeHomeCharacter: (id: string, change: CharacterChange) =>
    request<void>('POST', `/home-characters/${id}/changes`, change),
  setHomePortrait: (id: string, choice: PortraitChoice) =>
    sendPortrait(`/home-characters/${id}/portrait`, choice),
  cropHomePortrait: (id: string, crop: Crop) =>
    request<void>('PUT', `/home-characters/${id}/portrait/crop`, crop),
  removeHomePortrait: (id: string) => request<void>('DELETE', `/home-characters/${id}/portrait`),
  shareCharacter: (id: string, choice: GalleryChoice) =>
    request<void>('PUT', `/home-characters/${id}/gallery`, choice),
  gallery: ({ search, page }: GalleryQuery) =>
    request<Gallery>('GET', `/gallery?${new URLSearchParams({ search, page: `${page}` })}`),
  copyFromGallery: (id: string) => request<CreatedItem>('POST', `/gallery/${id}/copy`),
  copyReadyCharacter: (look: string) =>
    request<CreatedItem>('POST', `/gallery/ready/${encodeURIComponent(look)}/copy`),
  removeSavedCharacter: (savedId: string) =>
    request<OwnProfile>('DELETE', `/profiles/me/saved-characters/${savedId}`),
  tables: () => request<TableSummary[]>('GET', '/tables'),
  table: (id: string) => request<TableDetail>('GET', `/tables/${id}`),
  createTable: (input: NewTableInput) => request<TableDetail>('POST', '/tables', input),
  updateTable: (id: string, input: TableInput) =>
    request<TableDetail>('PUT', `/tables/${id}`, input),
  removeTable: (id: string) => request<void>('DELETE', `/tables/${id}`),
  /** Plays a campaign at the table, or none; the one before stays there for later. */
  playCampaign: (id: string, campaignId: string | null) =>
    request<TableDetail>('PUT', `/tables/${id}/campaign`, { campaignId }),
  releaseCampaign: (id: string, campaignId: string) =>
    request<TableDetail>('DELETE', `/tables/${id}/campaigns/${campaignId}`),
  createInvite: (id: string) => request<TableDetail>('POST', `/tables/${id}/invite`),
  removeInvite: (id: string) => request<TableDetail>('DELETE', `/tables/${id}/invite`),
  /** Removes someone, or leaves; a game master who leaves may take a copy of what they brought. */
  removeMember: (id: string, userId: string, keepCopy = false) =>
    request<void>('DELETE', `/tables/${id}/members/${userId}${keepCopy ? '?keepCopy=1' : ''}`),
  changeRoles: (id: string, input: RolesInput) =>
    request<TableDetail>('PUT', `/tables/${id}/roles`, input),
  answerRequest: (id: string, userId: string, accept: boolean) =>
    request<void>('POST', `/tables/${id}/requests/${userId}`, { accept }),
  /** What this person asked for, and the answers. */
  requests: () => request<OwnRequest[]>('GET', '/requests'),
  askToJoin: (tableId: string, input: JoinRequestInput) =>
    request<void>('PUT', `/requests/${tableId}`, input),
  /** Takes a request back, or puts its answer away. */
  withdrawRequest: (tableId: string) => request<void>('DELETE', `/requests/${tableId}`),
  publicTables: ({ search, language, access, free, page }: PublicTablesFilter) =>
    request<PublicTables>(
      'GET',
      `/public-tables?${new URLSearchParams({
        ...{ search, page: `${page}` },
        ...(language && { language }),
        ...(access && { access }),
        ...(free && { free: '1' }),
      })}`,
    ),
  publicTable: (id: string) => request<PublicTable>('GET', `/public-tables/${id}`),
  joinPublicTable: (id: string) => request<JoinedTable>('POST', `/public-tables/${id}/join`),
  campaigns: () => request<CampaignSummary[]>('GET', '/campaigns'),
  campaign: (id: string) => request<CampaignDetail>('GET', `/campaigns/${id}`),
  readyCampaigns: () => request<ReadyCampaignSummary[]>('GET', '/ready-campaigns'),
  readyMapUrl: (readyId: string, mapId: string) => `/api/ready-campaigns/${readyId}/maps/${mapId}`,
  startReadyCampaign: (readyId: string) =>
    request<CampaignDetail>('POST', `/ready-campaigns/${readyId}/start`),
  createCampaign: (input: CampaignInput) => request<CampaignDetail>('POST', '/campaigns', input),
  updateCampaign: (id: string, input: CampaignInput) =>
    request<CampaignDetail>('PUT', `/campaigns/${id}`, input),
  /** A picture for the cover, or null to go back to the drawn map. */
  setCover: (id: string, cover: File | null) =>
    cover
      ? request<CampaignDetail>('PUT', `/campaigns/${id}/cover`, checkImage(cover))
      : request<CampaignDetail>('DELETE', `/campaigns/${id}/cover`),
  removeCampaign: (id: string) => request<void>('DELETE', `/campaigns/${id}`),
  takeSeat: (id: string, input: SeatInput) =>
    request<TableSeat>('POST', `/campaigns/${id}/seat`, input),
  invite: (code: string) => request<InvitePreview>('GET', `/invites/${encodeURIComponent(code)}`),
  join: (code: string) => request<JoinedTable>('POST', `/invites/${encodeURIComponent(code)}/join`),

  imageUrl: (imageId: string) => `/api/images/${imageId}`,
  smallImageUrl: (imageId: string) => `/api/images/${imageId}/small`,
  tokenPicture: ({ imageId }: Pick<Token, 'imageId'>) =>
    imageId ? api.smallImageUrl(imageId) : undefined,
  addScene: async (id: string, file: File) => {
    const name = sceneNameFrom(file.name) || copy.scenes.unnamed;
    const query = new URLSearchParams({ name, fileName: file.name });
    return request<CreatedItem>('POST', `/campaigns/${id}/scenes?${query}`, checkImage(file));
  },
  updateScene: (id: string, sceneId: string, input: SceneInput) =>
    request<void>('PUT', `/campaigns/${id}/scenes/${sceneId}`, input),
  /** Another picture for the same map. */
  replaceMap: async (id: string, sceneId: string, file: File) => {
    const query = new URLSearchParams({ fileName: file.name });
    const path = `/campaigns/${id}/scenes/${sceneId}/image?${query}`;
    return request<void>('PUT', path, checkImage(file));
  },
  orderScenes: (id: string, sceneIds: readonly string[]) =>
    request<void>('PUT', `/campaigns/${id}/scenes/order`, { sceneIds }),
  removeScene: (id: string, sceneId: string) =>
    request<void>('DELETE', `/campaigns/${id}/scenes/${sceneId}`),
  showScene: (id: string, sceneId: string) =>
    request<void>('PUT', `/campaigns/${id}/active-scene`, { sceneId }),
  setFog: (id: string, sceneId: string, on: boolean) =>
    request<void>('PUT', `/campaigns/${id}/scenes/${sceneId}/fog`, { on }),
  addFogArea: (id: string, sceneId: string, area: FogArea) =>
    request<void>('POST', `/campaigns/${id}/scenes/${sceneId}/fog/areas`, area),
  undoFog: (id: string, sceneId: string) =>
    request<void>('DELETE', `/campaigns/${id}/scenes/${sceneId}/fog/areas/last`),
  addToken: (id: string, sceneId: string, input: NewTokenInput) =>
    request<CreatedItem>('POST', `/campaigns/${id}/scenes/${sceneId}/tokens`, input),
  addCreatureToken: (id: string, sceneId: string, input: CreatureTokenInput) =>
    request<CreatedItem>('POST', `/campaigns/${id}/scenes/${sceneId}/creatures`, input),
  addItemToken: (id: string, sceneId: string, input: ItemTokenInput) =>
    request<CreatedItem>('POST', `/campaigns/${id}/scenes/${sceneId}/items`, input),
  updateToken: (id: string, tokenId: string, input: TokenInput) =>
    request<void>('PUT', `/campaigns/${id}/tokens/${tokenId}`, input),
  duplicateToken: (id: string, tokenId: string) =>
    request<CreatedItem>('POST', `/campaigns/${id}/tokens/${tokenId}/duplicate`),
  removeToken: (id: string, tokenId: string) =>
    request<void>('DELETE', `/campaigns/${id}/tokens/${tokenId}`),
  setTokenImage: async (id: string, tokenId: string, file: File) =>
    request<void>('PUT', `/campaigns/${id}/tokens/${tokenId}/image`, checkImage(file)),
  removeTokenImage: (id: string, tokenId: string) =>
    request<void>('DELETE', `/campaigns/${id}/tokens/${tokenId}/image`),
  /** The token shows what its creature or item looks like. */
  showOriginal: (id: string, tokenId: string) =>
    request<void>('PUT', `/campaigns/${id}/tokens/${tokenId}/original-picture`),

  /** The coins whoever takes the item gets with it. */
  setTokenStack: (id: string, tokenId: string, input: TokenStackInput) =>
    request<void>('PUT', `/campaigns/${id}/tokens/${tokenId}/stack`, input),
  setTokenCoins: (id: string, tokenId: string, coins: Purse) =>
    request<void>('PUT', `/campaigns/${id}/tokens/${tokenId}/coins`, coins),
  /** Puts an item of the map in another one, or takes it out again with null. */
  putInside: (id: string, tokenId: string, insideId: string | null) =>
    request<void>('PUT', `/campaigns/${id}/tokens/${tokenId}/inside`, { insideId }),

  setPicture: async (id: string, kind: PictureKind, subjectId: string, file: File) =>
    request<void>('PUT', `/campaigns/${id}/pictures/${kind}/${subjectId}`, checkImage(file)),
  removePicture: (id: string, kind: PictureKind, subjectId: string) =>
    request<void>('DELETE', `/campaigns/${id}/pictures/${kind}/${subjectId}`),

  earlierMessages: (id: string, side: ChatSide, before: string) =>
    request<ChatPage>('GET', `/campaigns/${id}/messages?side=${side}&before=${before}`),
  addCharacter: (id: string, input: CharacterInput) =>
    request<CreatedItem>('POST', `/campaigns/${id}/characters`, input),
  makeCharacter: (id: string, input: NewCharacterInput) =>
    request<CreatedItem>('POST', `/campaigns/${id}/characters/guided`, input),
  /** A copy of a character of the profile. */
  bringCharacter: (id: string, input: SavedCharacterInput) =>
    request<CreatedItem>('POST', `/campaigns/${id}/characters/saved`, input),
  updateCharacter: (id: string, characterId: string, input: CharacterInput) =>
    request<void>('PUT', `/campaigns/${id}/characters/${characterId}`, input),
  /** The person plays it from now on. */
  playCharacter: (id: string, characterId: string, input: PlayInput) =>
    request<void>('POST', `/campaigns/${id}/characters/${characterId}/play`, input),
  levelUp: (id: string, characterId: string, choice: LevelUp) =>
    request<LevelGain>('POST', `/campaigns/${id}/characters/${characterId}/level`, choice),
  changeHitPoints: (id: string, characterId: string, change: HitPointChange) =>
    request<void>('POST', `/campaigns/${id}/characters/${characterId}/hit-points`, change),
  changeCharacter: (id: string, characterId: string, change: CharacterChange) =>
    request<void>('POST', `/campaigns/${id}/characters/${characterId}/changes`, change),
  removeCharacter: (id: string, characterId: string) =>
    request<void>('DELETE', `/campaigns/${id}/characters/${characterId}`),
  setPortrait: (id: string, characterId: string, choice: PortraitChoice) =>
    sendPortrait(`/campaigns/${id}/characters/${characterId}/portrait`, choice),
  cropPortrait: (id: string, characterId: string, crop: Crop) =>
    request<void>('PUT', `/campaigns/${id}/characters/${characterId}/portrait/crop`, crop),
  removePortrait: (id: string, characterId: string) =>
    request<void>('DELETE', `/campaigns/${id}/characters/${characterId}/portrait`),
  addCreature: (id: string, input: NewCreatureInput) =>
    request<CreatedItem>('POST', `/campaigns/${id}/creatures`, input),
  updateCreature: (id: string, creatureId: string, input: CreatureInput) =>
    request<void>('PUT', `/campaigns/${id}/creatures/${creatureId}`, input),
  removeCreature: (id: string, creatureId: string) =>
    request<void>('DELETE', `/campaigns/${id}/creatures/${creatureId}`),
  addItem: (id: string, input: NewItemInput) =>
    request<CreatedItem>('POST', `/campaigns/${id}/items`, input),
  updateItem: (id: string, itemId: string, item: Item) =>
    request<void>('PUT', `/campaigns/${id}/items/${itemId}`, item),
  removeItem: (id: string, itemId: string) =>
    request<void>('DELETE', `/campaigns/${id}/items/${itemId}`),
  addPage: (id: string, input: StoryPageInput) =>
    request<CreatedItem>('POST', `/campaigns/${id}/pages`, input),
  updatePage: (id: string, pageId: string, input: StoryPageInput) =>
    request<void>('PUT', `/campaigns/${id}/pages/${pageId}`, input),
  placePage: (id: string, pageId: string, place: StoryPlace | null) =>
    request<void>('PUT', `/campaigns/${id}/pages/${pageId}/place`, { place }),
  renameChapter: (id: string, chapter: string, name: string) =>
    request<void>('PUT', `/campaigns/${id}/pages/chapter`, { chapter, name }),
  orderPages: (id: string, pageIds: readonly string[]) =>
    request<void>('PUT', `/campaigns/${id}/pages/order`, { pageIds }),
  removePage: (id: string, pageId: string) =>
    request<void>('DELETE', `/campaigns/${id}/pages/${pageId}`),
};
