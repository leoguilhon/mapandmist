import { Inject, Injectable } from '@nestjs/common';
import type { InvitePreview, JoinedTable } from '@app/shared';
import { teaserOf } from '../campaigns/views.js';
import { GroupsService } from '../groups/groups.service.js';
import { openSeatsOf } from '../groups/seats.js';
import { refuse } from '../http/errors.js';
import { DATABASE, type Database } from '../store/database.js';

/** Joining a table with the link someone there shared. */
@Injectable()
export class InvitesService {
  constructor(
    @Inject(DATABASE) private readonly db: Database,
    @Inject(GroupsService) private readonly groups: GroupsService,
  ) {}

  async preview(code: string): Promise<InvitePreview> {
    const table = await this.db.table.findUnique({
      where: { inviteCode: code },
      include: { campaign: true, members: { include: { user: true } } },
    });
    if (!table) throw refuse('invite-not-found');
    const { name, campaign, seats, members } = table;
    const players = members.filter(({ role }) => role === 'player');
    return {
      tableName: name,
      gameMaster: members.find(({ role }) => role === 'gm')?.user.displayName ?? '',
      // An invitation opens without an account, and pictures do not.
      campaign: campaign && teaserOf(campaign, false),
      isFull: openSeatsOf(seats, players.length) === 0,
    };
  }

  /** Joins as a player, also a private table. Someone already there keeps their role. */
  join(userId: string, code: string): Promise<JoinedTable> {
    return this.groups.admit(userId, { inviteCode: code }, 'invite-not-found');
  }
}
