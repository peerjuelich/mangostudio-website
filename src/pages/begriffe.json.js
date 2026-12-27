import { terms, satz } from '../data/begriffe.js';
export const GET = () => new Response(JSON.stringify(Object.fromEntries(terms.map((t) => [t.slug, [t.name, satz(t.def)]]))), { headers: { 'Content-Type': 'application/json' } });
