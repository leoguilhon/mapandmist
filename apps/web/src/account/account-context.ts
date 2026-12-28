import type { Language } from '@app/dnd5e';
import type { Account } from '@app/shared';
import { createContext, use } from 'react';

interface SignedInAccount {
  readonly account: Account;
  /** Something about the account changed, such as the name. */
  readonly onChange: (account: Account) => void;
  /** Loads the page again in the other language. */
  readonly onLanguage: (language: Language) => void;
}

const AccountContext = createContext<SignedInAccount | undefined>(undefined);

/** Gives the pages inside it the signed-in account. */
export const AccountProvider = AccountContext;

/** The signed-in account and the ways to change it; only for pages that need one. */
export function useSignedIn(): SignedInAccount {
  const signedIn = use(AccountContext);
  if (!signedIn) throw new Error('useSignedIn needs a signed-in page.');
  return signedIn;
}

export const useAccount = (): Account => useSignedIn().account;
