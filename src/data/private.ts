/** Détails non validés : lus dans private-details.ts (hors dépôt) et seulement si le drapeau correspondant est actif. */
import { PREVIEW_CASES, PREVIEW_REFERENCES } from "../config";
const mods = import.meta.glob<{ default: Record<string, string> }>("./private-details.ts", { eager: true });
const priv = Object.values(mods)[0]?.default ?? {};
export const detail = (key: string, fallback: string) => (PREVIEW_CASES && priv[key]) || fallback;
export const references: string[] = PREVIEW_REFERENCES && priv.references ? priv.references.split("|") : [];
