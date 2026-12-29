import type { CampaignMember, TableDetail } from '@app/shared';
import { LogOut, UserMinus } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useAccount } from '../account/account-context.js';
import { api } from '../api.js';
import { copy } from '../copy.js';
import { Avatar } from '../profile/Avatar.js';
import type { TablePresence } from '../table/use-table.js';
import { ConfirmDialog } from '../ui/ConfirmDialog.js';
import { KeepCopy } from './KeepCopy.js';

const text = copy.group;

interface GroupPanelProps {
  readonly table: TableDetail;
  readonly presence: TablePresence;
  readonly onChanged: () => void;
}

/** Everyone at the table and who is there now. */
export function GroupPanel({ table, presence, onChanged }: GroupPanelProps) {
  const account = useAccount();
  const navigate = useNavigate();
  const [removing, setRemoving] = useState<CampaignMember>();
  const [leaving, setLeaving] = useState(false);
  const [keepCopy, setKeepCopy] = useState(true);
  const { online, reconnecting } = presence;

  return (
    <section className="group">
      <header className="group-header">
        <h2>{text.title}</h2>
        <p className="muted" role="status">
          {reconnecting && text.reconnecting}
          {online && text.onlineCount(online.size)}
        </p>
      </header>
      <ul className="members">
        {table.members.map((member) => {
          const isOnline = online?.has(member.userId) ?? false;
          return (
            <li key={member.userId} className={isOnline ? 'member member-online' : 'member'}>
              <Avatar name={member.displayName} looks={member} />
              <span className="member-body">
                <span className="member-name">
                  <Link
                    to={member.userId === account.id ? '/profile' : `/people/${member.userId}`}
                    title={copy.profile.openOf(member.displayName)}
                  >
                    {member.displayName}
                  </Link>
                  {member.userId === account.id && <span className="muted"> ({text.you})</span>}
                </span>
                <span className="member-facts">
                  <span className={`role role-${member.role}`}>{copy.roles[member.role]}</span>
                  {member.userId === table.ownerId && <span>{text.owner}</span>}
                  {online && (
                    <span className="member-status">{isOnline ? text.online : text.offline}</span>
                  )}
                </span>
              </span>
              {(table.role === 'gm' || table.isOwner) &&
                member.role === 'player' &&
                member.userId !== table.ownerId && (
                  <button
                    type="button"
                    className="icon-button"
                    aria-label={text.remove(member.displayName)}
                    title={text.remove(member.displayName)}
                    onClick={() => setRemoving(member)}
                  >
                    <UserMinus aria-hidden />
                  </button>
                )}
            </li>
          );
        })}
      </ul>
      {!table.isOwner && (
        <button type="button" className="button" onClick={() => setLeaving(true)}>
          <LogOut aria-hidden />
          {text.leave}
        </button>
      )}
      {removing && (
        <ConfirmDialog
          title={copy.memberRemoval.title(removing.displayName)}
          body={copy.memberRemoval.body}
          confirm={copy.memberRemoval.confirm}
          onClose={() => setRemoving(undefined)}
          onConfirm={async () => {
            await api.removeMember(table.id, removing.userId);
            setRemoving(undefined);
            onChanged();
          }}
        />
      )}
      {leaving && (
        <ConfirmDialog
          title={copy.leaving.title(table.name)}
          body={table.role === 'gm' ? copy.leaving.gameMaster : copy.leaving.body[table.access]}
          confirm={copy.leaving.confirm}
          onClose={() => setLeaving(false)}
          onConfirm={async () => {
            await api.removeMember(table.id, account.id, table.mayKeepCopy && keepCopy);
            await navigate('/', { replace: true });
          }}
        >
          {table.mayKeepCopy && <KeepCopy checked={keepCopy} onChange={setKeepCopy} />}
        </ConfirmDialog>
      )}
    </section>
  );
}
