import type { OwnProfile } from '@app/shared';
import { Camera, Pencil } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { useSignedIn } from '../account/account-context.js';
import { api, errorText } from '../api.js';
import { copy } from '../copy.js';
import { LoadError, Loading } from '../ui/Notice.js';
import { useLoad } from '../ui/use-load.js';
import { AvatarDialog } from './AvatarDialog.js';
import { Characters } from './Characters.js';
import { Information, Preferences } from './Preferences.js';
import { ProfileForm } from './ProfileForm.js';
import { ProfileView } from './ProfileView.js';

const text = copy.profile;

/** The profile of who is signed in, with everything they can change about it. */
export function ProfilePage() {
  const { account, onChange } = useSignedIn();
  const { result, retry, replace } = useLoad(api.profile);
  const [dialog, setDialog] = useState<'edit' | 'avatar'>();
  const close = () => setDialog(undefined);

  if (result.state !== 'ready') {
    return (
      <main className="page">
        {result.state === 'loading' ? (
          <Loading />
        ) : (
          <LoadError message={errorText(result.error)} onRetry={retry} />
        )}
      </main>
    );
  }

  const profile = result.data;
  function change(next: OwnProfile) {
    replace(next);
    // The bar at the top shows some of it.
    const { displayName, avatarId, accent } = next;
    onChange({ ...account, displayName, avatarId, accent });
  }
  return (
    <>
      <ProfileView
        profile={profile}
        isOwn
        avatarAction={
          <button
            type="button"
            className="profile-avatar-change"
            aria-label={text.avatar.change}
            title={text.avatar.change}
            onClick={() => setDialog('avatar')}
          >
            <Camera aria-hidden />
          </button>
        }
        actions={
          <button type="button" className="button" onClick={() => setDialog('edit')}>
            <Pencil aria-hidden />
            {text.edit}
          </button>
        }
        characters={
          <Characters characters={profile.characters}>
            <Link className="button" to="/characters">
              {copy.atHome.manage}
            </Link>
          </Characters>
        }
        side={
          <>
            <Preferences profile={profile} onChange={change} />
            <Information profile={profile} />
          </>
        }
      />
      {dialog === 'edit' && (
        <ProfileForm
          profile={profile}
          onClose={close}
          onSave={async (input) => {
            change(await api.updateProfile(input));
            close();
          }}
        />
      )}
      {dialog === 'avatar' && <AvatarDialog profile={profile} onChange={change} onClose={close} />}
    </>
  );
}
