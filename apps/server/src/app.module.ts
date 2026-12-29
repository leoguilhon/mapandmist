import { Module, type DynamicModule } from '@nestjs/common';
import { AuthController } from './auth/auth.controller.js';
import { AuthService } from './auth/auth.service.js';
import { SessionGuard } from './auth/session.guard.js';
import { BoardStore } from './boards/board-store.js';
import { LootStore } from './boards/loot-store.js';
import { BoardsController } from './boards/boards.controller.js';
import { BoardsService } from './boards/boards.service.js';
import { CampaignCopier } from './campaigns/campaign-copier.js';
import { CampaignsController } from './campaigns/campaigns.controller.js';
import { CampaignsService } from './campaigns/campaigns.service.js';
import { CharacterStore } from './characters/character-store.js';
import { CharactersController } from './characters/characters.controller.js';
import { CharactersService } from './characters/characters.service.js';
import { PortraitsController } from './characters/portraits.controller.js';
import { PortraitsService } from './characters/portraits.service.js';
import { ChatStore } from './chat/chat-store.js';
import { ChatController } from './chat/chat.controller.js';
import { CreatureStore } from './creatures/creature-store.js';
import { CreaturesController } from './creatures/creatures.controller.js';
import { CreaturesService } from './creatures/creatures.service.js';
import { GroupsController } from './groups/groups.controller.js';
import { GroupsService } from './groups/groups.service.js';
import { PublicTablesController } from './groups/public-tables.controller.js';
import { PublicTablesService } from './groups/public-tables.service.js';
import { RequestsController } from './groups/requests.controller.js';
import { RequestsService } from './groups/requests.service.js';
import { HealthController } from './http/health.controller.js';
import { ImagesController } from './images/images.controller.js';
import { ARTWORK_FOLDER, ImagesService, UPLOADS_FOLDER } from './images/images.service.js';
import { InvitesController } from './invites/invites.controller.js';
import { InvitesService } from './invites/invites.service.js';
import { ItemStore } from './items/item-store.js';
import { ItemsController } from './items/items.controller.js';
import { ItemsService } from './items/items.service.js';
import { PictureStore } from './pictures/picture-store.js';
import { PicturesController } from './pictures/pictures.controller.js';
import { PicturesService } from './pictures/pictures.service.js';
import { ProfilesController } from './profiles/profiles.controller.js';
import {
  GalleryController,
  HomeCharactersController,
} from './profiles/home-characters.controller.js';
import { HomeCharactersService } from './profiles/home-characters.service.js';
import { ProfilesService } from './profiles/profiles.service.js';
import { RecordStore } from './profiles/record-store.js';
import { ReadyCampaignsController } from './ready/ready-campaigns.controller.js';
import { READY_MAPS_FOLDER, ReadyCampaignsService } from './ready/ready-campaigns.service.js';
import { DATABASE, type Database } from './store/database.js';
import { StoryStore } from './story/story-store.js';
import { StoryController } from './story/story.controller.js';
import { StoryService } from './story/story.service.js';
import { TableRooms } from './tables/table-rooms.js';

export interface Folders {
  /** Where uploaded pictures are kept. */
  readonly uploads: string;
  /** The maps of the ready campaigns. */
  readonly readyMaps: string;
  /** The pictures of creatures and items that come with the platform. */
  readonly artwork: string;
}

@Module({})
export class AppModule {
  static create(database: Database, { uploads, readyMaps, artwork }: Folders): DynamicModule {
    return {
      module: AppModule,
      controllers: [
        HealthController,
        AuthController,
        ProfilesController,
        HomeCharactersController,
        GalleryController,
        GroupsController,
        PublicTablesController,
        RequestsController,
        CampaignsController,
        ReadyCampaignsController,
        InvitesController,
        BoardsController,
        CharactersController,
        PortraitsController,
        CreaturesController,
        ItemsController,
        PicturesController,
        StoryController,
        ChatController,
        ImagesController,
      ],
      providers: [
        { provide: DATABASE, useValue: database },
        { provide: UPLOADS_FOLDER, useValue: uploads },
        { provide: READY_MAPS_FOLDER, useValue: readyMaps },
        { provide: ARTWORK_FOLDER, useValue: artwork },
        BoardStore,
        CharacterStore,
        LootStore,
        CreatureStore,
        ItemStore,
        PictureStore,
        ChatStore,
        StoryStore,
        StoryService,
        CharactersService,
        PortraitsService,
        CreaturesService,
        ItemsService,
        PicturesService,
        BoardsService,
        ImagesService,
        AuthService,
        SessionGuard,
        RecordStore,
        ProfilesService,
        HomeCharactersService,
        GroupsService,
        PublicTablesService,
        RequestsService,
        CampaignCopier,
        CampaignsService,
        ReadyCampaignsService,
        InvitesService,
        TableRooms,
      ],
    };
  }
}
