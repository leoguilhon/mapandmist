import { Images, UserRound } from 'lucide-react';
import { NavLink } from 'react-router';
import { copy } from '../copy.js';

const text = copy.atHome;

/** Between the person's own characters and those of everyone. */
export function CharacterTabs() {
  return (
    <nav className="character-tabs" aria-label={text.title}>
      <NavLink to="/characters" end className="button">
        <UserRound aria-hidden />
        {text.mine}
      </NavLink>
      <NavLink to="/gallery" className="button">
        <Images aria-hidden />
        {copy.gallery.title}
      </NavLink>
    </nav>
  );
}
