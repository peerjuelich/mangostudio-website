// One topical photo per article. New photos are art-<slug>.webp; the rest reuse service and industry photos.
const reuse = {
  'ki-verteidigung-claude-mythos': 'foto-server',
  'firmendaten-chatgpt-sicher': 'svc-ki-sicherheit',
  'ki-schulung-mitarbeiter': 'svc-ki-schulung',
  'ki-einfuehren-plan': 'svc-ki-einfuehrung',
  'ki-rezeption': 'svc-ki-rezeption',
  'ki-automatisierung-kleine-unternehmen': 'svc-backoffice-automatisierung',
  'individuelle-software-oder-standard': 'svc-unternehmenssoftware',
  'eigenes-crm-oder-abo': 'svc-crm',
  'software-verbinden': 'svc-software-verbinden',
  'lead-radar': 'svc-lead-radare-berlin',
  'google-ads-oder-seo': 'svc-google-ads',
  'was-kostet-eine-website': 'svc-websites',
  'was-kostet-geo-optimierung': 'foto-team',
  'website-relaunch-seo': 'foto-designer',
  'b2b-dienstleister-anfragen-google-chatgpt': 'br-logistik-und-b2b-dienstleister',
  'band-event-online-gebucht-werden': 'br-bands-kuenstler-und-events',
  'handwerksbetrieb-mehr-anfragen-google': 'br-handwerk-und-werkstaetten',
  'makler-in-chatgpt': 'br-immobilienmakler',
  'online-shop-in-chatgpt-empfohlen': 'br-online-shops-und-marken',
  'praxis-bei-google-und-chatgpt-gefunden-werden': 'br-aerzte-und-praxen',
  'restaurant-bei-google-und-chatgpt': 'br-gastronomie-und-hotels',
  'steuerkanzlei-mandanten-google-chatgpt': 'br-steuerberater-und-kanzleien',
  'studio-online-gefunden-werden': 'br-fitness-und-pilatesstudios',
  'versicherungsmakler-finanzberater-online-finden': 'br-versicherungs-und-finanzberater',
};
export const svcPhoto = (slug) => `/m/svc-${slug === 'lead-radare' ? 'lead-radare-berlin' : slug}.webp`;
export const cover = (slug) => `/m/${reuse[slug] || 'art-' + slug}.webp`;
