import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';
import { copy } from '../copy.js';

const text = copy.tables;

/** Back to the person's own tables, or to the public ones. */
export function BackLink({ to = '/' }: { readonly to?: '/' | '/find' }) {
  return (
    <Link className="back-link" to={to}>
      <ArrowLeft aria-hidden />
      {to === '/' ? text.back : text.find.title}
    </Link>
  );
}
