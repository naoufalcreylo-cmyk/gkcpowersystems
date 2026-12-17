/**
 * Détails de cas non encore validés par le client (« 70 villas », etc.).
 * Ils vivent dans `private-details.ts`, exclu du dépôt Git : le dépôt public et
 * le build anonymisé n'en contiennent donc aucune trace.
 */
import { SHOW_CASE_DETAILS } from "../config";

type Details = Record<string, string>;
const mods = import.meta.glob<{ default: Details }>("./private-details.ts", { eager: true });
const priv: Details = Object.values(mods)[0]?.default ?? {};

/** Renvoie le détail privé en aperçu s'il existe, sinon la formulation anonymisée. */
export function caseDetail(key: string, fallback: string): string {
  return (SHOW_CASE_DETAILS && priv[key]) || fallback;
}
export const hasPrivateDetails = SHOW_CASE_DETAILS && Object.keys(priv).length > 0;
