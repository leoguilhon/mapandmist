import { ReadyCampaigns } from './ReadyCampaigns.js';

/** What can be played without preparing anything. */
export function AdventuresPage() {
  return (
    <main className="page">
      <ReadyCampaigns as="h1" />
    </main>
  );
}
