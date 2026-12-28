import type { Profile } from '@app/shared';
import type { ReactNode } from 'react';
import { STYLE_ART } from '../brand/art.js';
import { copy } from '../copy.js';
import { Achievements } from './Achievements.js';
import { Avatar } from './Avatar.js';
import { D20Chart } from './D20Chart.js';
import { formatMonth } from './dates.js';
import { StatTiles } from './StatTiles.js';

const text = copy.profile;

interface ProfileViewProps {
  readonly profile: Profile;
  readonly isOwn: boolean;
  /** Goes over the picture. */
  readonly avatarAction?: ReactNode;
  readonly actions?: ReactNode;
  readonly characters: ReactNode;
  /** Below the numbers, beside everything else. */
  readonly side?: ReactNode;
}

/** Someone's profile, for themself and for who plays with them. */
export function ProfileView({
  profile,
  isOwn,
  avatarAction,
  actions,
  characters,
  side,
}: ProfileViewProps) {
  const { displayName, accent, bio, playStyle, memberSince, stats, achievements } = profile;
  const style = playStyle ?? 'new';
  return (
    <main className={`page profile accent-${accent}`}>
      <header className="profile-banner">
        <img className="profile-banner-art" src={STYLE_ART[style]} alt="" />
        <div className="profile-avatar">
          <Avatar name={displayName} looks={profile} large />
          {avatarAction}
        </div>
        <div className="profile-person">
          <h1>{displayName}</h1>
          <p className="profile-style">{text.styles[style]}</p>
          {bio && <p className="profile-bio">{bio}</p>}
          <p className="muted">{text.since(formatMonth(memberSince))}</p>
          {actions && <div className="profile-actions">{actions}</div>}
        </div>
      </header>

      <StatTiles stats={stats} isOwn={isOwn} />

      <div className="profile-columns">
        <div className="profile-main">
          {characters}
          <Achievements achieved={achievements} stats={isOwn ? stats : undefined} />
        </div>
        <aside className="profile-side">
          <D20Chart counts={stats.d20} />
          {side}
        </aside>
      </div>
    </main>
  );
}
