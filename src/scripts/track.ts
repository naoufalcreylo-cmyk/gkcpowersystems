/**
 * Points d'accroche analytiques — aucun traceur n'est chargé par défaut.
 * Si un outil est ajouté plus tard (après validation du client), il suffit d'écouter
 * l'événement « gkc:track » ou de définir window.dataLayer. Aucune donnée personnelle
 * (nom, téléphone, e-mail, message) n'est jamais transmise.
 */
type TrackEvent = { event: string; label?: string; path: string };
declare global { interface Window { dataLayer?: unknown[]; gkcTrack?: (e: string, label?: string) => void } }

export function track(event: string, label?: string) {
  const detail: TrackEvent = { event, label, path: location.pathname };
  window.dispatchEvent(new CustomEvent("gkc:track", { detail }));
  if (Array.isArray(window.dataLayer)) window.dataLayer.push(detail);
}
window.gkcTrack = track;

document.addEventListener("click", (e) => {
  const el = (e.target as Element | null)?.closest<HTMLElement>("[data-track]");
  if (el) track(el.dataset.track!, el.dataset.trackLabel);
});
