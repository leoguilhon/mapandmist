import { LogOut, Map, Search, Sparkles, UserRound, UsersRound, VenetianMask } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { Logo } from '../brand/Logo.js';
import { copy } from '../copy.js';
import { Avatar } from '../profile/Avatar.js';
import { useSignedIn } from './account-context.js';
import { LanguageSelect } from './LanguageSelect.js';

const text = copy.nav;

/** The way around the site, on every page but the table. */
export function TopBar({ onSignOut }: { readonly onSignOut: () => void }) {
  const { pathname } = useLocation();
  return (
    <header className="topbar">
      <div className="topbar-inside">
        <Link to="/" className="topbar-home" aria-label={text.home}>
          <Logo />
        </Link>
        <nav className="topbar-links" aria-label={text.label}>
          <NavLink to="/">
            <UsersRound aria-hidden />
            <span>{text.tables}</span>
          </NavLink>
          <NavLink to="/find">
            <Search aria-hidden />
            <span>{text.find}</span>
          </NavLink>
          <NavLink to="/campaigns">
            <Map aria-hidden />
            <span>{text.campaigns}</span>
          </NavLink>
          <NavLink to="/adventures">
            <Sparkles aria-hidden />
            <span>{text.adventures}</span>
          </NavLink>
          <Link
            to="/characters"
            aria-current={/^\/(characters|gallery)/.test(pathname) ? 'page' : undefined}
          >
            <VenetianMask aria-hidden />
            <span>{text.characters}</span>
          </Link>
        </nav>
        <AccountMenu onSignOut={onSignOut} />
      </div>
    </header>
  );
}

function AccountMenu({ onSignOut }: { readonly onSignOut: () => void }) {
  const { account, onLanguage } = useSignedIn();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const leave = (event: Event) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener('pointerdown', leave);
    document.addEventListener('focusin', leave);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', leave);
      document.removeEventListener('focusin', leave);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  return (
    <div ref={ref} className="account-menu">
      <button
        ref={buttonRef}
        type="button"
        className="account-menu-button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={text.account(account.displayName)}
        onClick={() => setOpen(!open)}
      >
        <Avatar name={account.displayName} looks={account} />
      </button>
      {open && (
        <div id={id} className="account-menu-panel">
          <p className="account-menu-person">
            <strong>{account.displayName}</strong>
            <span className="muted">{account.email}</span>
          </p>
          <Link to="/profile" className="menu-row" onClick={() => setOpen(false)}>
            <UserRound aria-hidden />
            {text.openProfile}
          </Link>
          <LanguageSelect onChoose={onLanguage} />
          <button type="button" className="menu-row" onClick={onSignOut}>
            <LogOut aria-hidden />
            {copy.account.signOut}
          </button>
        </div>
      )}
    </div>
  );
}
