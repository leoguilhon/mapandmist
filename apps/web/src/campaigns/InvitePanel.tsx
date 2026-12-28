import type { CampaignDetail } from '@app/shared';
import { Check, Copy, Link2 } from 'lucide-react';
import { useRef, useState } from 'react';
import { api } from '../api.js';
import { copy } from '../copy.js';
import { useSubmit } from '../ui/use-submit.js';

const text = copy.invite;

interface InvitePanelProps {
  readonly campaign: CampaignDetail;
  readonly onChange: (campaign: CampaignDetail) => void;
}

/** The game master's invite link: create, copy, replace or switch off. */
export function InvitePanel({ campaign, onChange }: InvitePanelProps) {
  const { busy, error, submit } = useSubmit();
  const linkRef = useRef<HTMLInputElement>(null);
  const [copiedLink, setCopiedLink] = useState<string>();
  const [copyByHand, setCopyByHand] = useState(false);
  const { id, inviteCode } = campaign;
  const link = inviteCode ? `${window.location.origin}/invite/${inviteCode}` : undefined;
  const copied = link !== undefined && copiedLink === link;

  const create = () => void submit(async () => onChange(await api.createInvite(id)));
  const remove = () => void submit(async () => onChange(await api.removeInvite(id)));

  async function copyLink(address: string) {
    try {
      await navigator.clipboard.writeText(address);
      setCopiedLink(address);
      setCopyByHand(false);
    } catch {
      // Without HTTPS, browsers allow it only on this computer: leave it selected to copy by hand.
      linkRef.current?.select();
      setCopyByHand(true);
    }
  }

  return (
    <section className="invite">
      <h2>{text.title}</h2>
      {link ? (
        <>
          <input
            ref={linkRef}
            className="invite-link"
            aria-label={text.link}
            readOnly
            value={link}
            onFocus={(event) => event.currentTarget.select()}
          />
          <button
            type="button"
            className="button button-primary"
            onClick={() => void copyLink(link)}
          >
            {copied ? <Check aria-hidden /> : <Copy aria-hidden />}
            <span role="status">{copied ? text.copied : text.copy}</span>
          </button>
          {copyByHand && <p role="alert">{text.copyByHand}</p>}
          <p className="field-hint">{text.active}</p>
          <div className="invite-actions">
            <button type="button" className="link-button" disabled={busy} onClick={create}>
              {text.replace}
            </button>
            <button type="button" className="link-button" disabled={busy} onClick={remove}>
              {text.remove}
            </button>
          </div>
        </>
      ) : (
        <>
          <p className="muted">{text.none}</p>
          <button type="button" className="button button-primary" disabled={busy} onClick={create}>
            <Link2 aria-hidden />
            {text.create}
          </button>
        </>
      )}
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}
