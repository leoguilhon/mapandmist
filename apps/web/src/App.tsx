import type { Account } from '@app/shared';
import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router';
import type { Language } from '@app/dnd5e';
import { AccountPage } from './account/AccountPage.js';
import { AccountProvider } from './account/account-context.js';
import { TopBar } from './account/TopBar.js';
import { api, ApiError, errorText, onSessionEnd } from './api.js';
import { AdventuresPage } from './campaigns/AdventuresPage.js';
import { CampaignsPage } from './campaigns/CampaignsPage.js';
import { CharactersPage } from './characters/CharactersPage.js';
import { GalleryPage } from './characters/GalleryPage.js';
import { copy } from './copy.js';
import { PublicTablesPage } from './groups/PublicTablesPage.js';
import { TablesPage } from './groups/TablesPage.js';
import { inLanguageOf, switchLanguage } from './language.js';
import { InvitePage } from './invites/InvitePage.js';
import { PersonPage } from './profile/PersonPage.js';
import { ProfilePage } from './profile/ProfilePage.js';
import { LoadError, Loading } from './ui/Notice.js';
import { useLoad } from './ui/use-load.js';

const CampaignPage = lazy(async () => {
  const { CampaignPage } = await import('./campaigns/CampaignPage.js');
  return { default: CampaignPage };
});
/** Loaded when first opened: it brings the live table's connection along. */
const LobbyPage = lazy(async () => {
  const { LobbyPage } = await import('./groups/LobbyPage.js');
  return { default: LobbyPage };
});
/** The game itself. Brings the map's drawing library along. */
const TablePage = lazy(async () => {
  const { TablePage } = await import('./board/TablePage.js');
  return { default: TablePage };
});

/** With every item and spell of the rules. */
const HomeCharacterPage = lazy(async () => {
  const { HomeCharacterPage } = await import('./characters/HomeCharacterPage.js');
  return { default: HomeCharacterPage };
});

/** The signed-in account, or null; being signed out is an answer, not a failure. */
async function currentAccount(): Promise<Account | null> {
  try {
    return await inLanguageOf(await api.me());
  } catch (error) {
    if (error instanceof ApiError && error.code === 'signed-out') return null;
    throw error;
  }
}

export function App() {
  const { result, retry, replace } = useLoad(currentAccount);
  // Any request can find out that the session ended; the page address is kept for the next sign-in.
  useEffect(() => onSessionEnd(() => replace(null)), [replace]);

  if (result.state === 'loading') return <Loading />;
  if (result.state === 'failed') {
    return <LoadError message={errorText(result.error)} onRetry={retry} />;
  }
  return (
    <BrowserRouter>
      {result.data ? (
        <SignedIn account={result.data} onChange={replace} onSignedOut={() => replace(null)} />
      ) : (
        <Routes>
          <Route path="/invite/:code" element={<AccountPage onSignedIn={replace} />} />
          <Route path="*" element={<AccountPage onSignedIn={replace} />} />
        </Routes>
      )}
    </BrowserRouter>
  );
}

interface SignedInProps {
  readonly account: Account;
  readonly onChange: (account: Account) => void;
  readonly onSignedOut: () => void;
}

function SignedIn({ account, onChange, onSignedOut }: SignedInProps) {
  const [problem, setProblem] = useState<string>();

  async function signOut() {
    try {
      await api.signOut();
      onSignedOut();
    } catch (error) {
      setProblem(errorText(error));
    }
  }

  async function changeLanguage(next: Language) {
    try {
      await api.changeLanguage({ language: next });
      if (!switchLanguage(next)) setProblem(copy.language.failed);
    } catch (error) {
      setProblem(errorText(error));
    }
  }

  const topbar = (
    <>
      <TopBar onSignOut={() => void signOut()} />
      {problem && (
        <p className="form-error page-error" role="alert">
          {problem}
        </p>
      )}
      <Outlet />
    </>
  );

  return (
    <AccountProvider value={{ account, onChange, onLanguage: (next) => void changeLanguage(next) }}>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route element={topbar}>
            <Route path="/" element={<TablesPage />} />
            <Route path="/tables/:id" element={<LobbyPage />} />
            <Route path="/find" element={<PublicTablesPage />} />
            <Route path="/campaigns" element={<CampaignsPage />} />
            <Route path="/adventures" element={<AdventuresPage />} />
            <Route path="/characters" element={<CharactersPage />} />
            <Route path="/characters/:id" element={<HomeCharacterPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/people/:id" element={<PersonPage />} />
            <Route path="/campaigns/:id" element={<CampaignPage />} />
            <Route path="/invite/:code" element={<InvitePage />} />
          </Route>
          {/* The game takes the whole screen. */}
          <Route path="/campaigns/:id/table" element={<TablePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </AccountProvider>
  );
}
