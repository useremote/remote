// How a viewer sees the host's displays together: which are shown and where each sits in the viewer's own layout.
// All of it lives in the viewer. Arranging never touches the host's real display positions or modes, so these
// functions are pure and take plain data, and Node tests can drive them.

import type { ViewDisplay } from "@remote/shared/displays";
import { FALLBACK_SIZE } from "@remote/shared/displays";

export type Placement = { id: string; x: number; y: number };
export type ViewLayout = {
  /** Multiple monitors mode: a checkbox beside every display, and every checked one is shown. */
  multi: boolean;
  /** The displays last checked, kept while the mode is off so turning it on again returns to them. */
  selected: string[];
  /** Where each display sits in this viewer's layout. */
  placed: Placement[];
};

export const isPortrait = (d: Pick<ViewDisplay, "width" | "height">) => d.height > d.width;

/** Physical monitors and virtual displays, each in the host's order. */
export function groupDisplays(displays: ViewDisplay[]) {
  return { physical: displays.filter(d => !d.virtual), virtual: displays.filter(d => d.virtual) };
}

/** The host's own arrangement as the starting layout. */
export function hostPlacements(displays: ViewDisplay[]): Placement[] {
  return displays.map(d => ({ id: d.id, x: d.x, y: d.y }));
}

/**
 * A saved layout made current: displays that went away are dropped, new ones join at their host position, and an
 * empty selection becomes every display (the first time, and after the last selected display went away).
 */
export function reconcile(saved: Partial<ViewLayout> | undefined, displays: ViewDisplay[]): ViewLayout {
  const ids = new Set(displays.map(d => d.id));
  const placed = hostPlacements(displays).map(host => saved?.placed?.find(p => p.id === host.id) ?? host);
  const kept = (saved?.selected ?? []).filter((id, i, all) => ids.has(id) && all.indexOf(id) === i);
  return { multi: saved?.multi === true, selected: kept.length ? kept : displays.map(d => d.id), placed };
}

/** Checks or unchecks one display. The last checked display cannot be unchecked: something must stay shown. */
export function toggleSelected(selected: string[], id: string, displays: ViewDisplay[]): string[] {
  const order = displays.map(d => d.id);
  if (selected.includes(id)) return selected.length > 1 ? selected.filter(s => s !== id) : selected;
  return order.filter(o => o === id || selected.includes(o));
}

/** Which display the single stream carries: the current one while it is checked, else the first checked. */
export function streamedDisplay(selected: string[], current: string, displays: ViewDisplay[]): string {
  if (selected.includes(current)) return current;
  return displays.find(d => selected.includes(d.id))?.id ?? current;
}

export const layoutKey = (deviceId: string) => `remote.monitors.${deviceId}`;

/** What was stored, or nothing when it is missing or damaged. Only the fields it can trust are read. */
export function readLayout(raw: string | null | undefined): Partial<ViewLayout> | undefined {
  if (!raw) return;
  let data: unknown;
  try { data = JSON.parse(raw); } catch { return; }
  if (!data || typeof data !== "object") return;
  const r = data as Record<string, unknown>;
  const text = (v: unknown): v is string => typeof v === "string" && /^\d{1,2}$/.test(v);
  const coord = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v) && Math.abs(v) <= 1e6;
  return {
    multi: r.multi === true,
    selected: Array.isArray(r.selected) ? r.selected.filter(text).slice(0, 64) : undefined,
    placed: Array.isArray(r.placed) ? r.placed.filter((p): p is Placement => !!p && text(p.id) && coord(p.x) && coord(p.y)).slice(0, 64) : undefined,
  };
}

type Loose = { id: string; label?: string; virtual?: boolean; primary?: boolean; x?: number; y?: number; width?: number; height?: number; rotation?: number };

/**
 * What the device reports as its displays, made whole: a host or dashboard that sends no geometry gets 1920 by 1080
 * tiles side by side, and a virtual display is named by its place in the list, as the picker has always named it.
 */
export function toViewDisplays(list: Loose[] | undefined): ViewDisplay[] {
  let spare = 0;
  return (list ?? []).map(d => {
    const hasPlace = typeof d.x === "number" && typeof d.y === "number";
    const x = hasPlace ? d.x! : spare;
    if (!hasPlace) spare += FALLBACK_SIZE.width;
    const virtual = d.virtual === true;
    return { id: d.id, virtual, primary: d.primary, x, y: hasPlace ? d.y! : 0,
      width: d.width && d.width > 0 ? d.width : FALLBACK_SIZE.width, height: d.height && d.height > 0 ? d.height : FALLBACK_SIZE.height,
      rotation: d.rotation ?? 0, label: virtual ? `Virtual display ${Number(d.id) + 1}` : d.label || `Display ${Number(d.id) + 1}` };
  });
}
