import { useCallback, useMemo, useSyncExternalStore } from "react";
import type { ViewDisplay } from "@remote/shared/displays";
import { layoutKey, readLayout, reconcile, type ViewLayout } from "./monitor-layout";

// Every part of the page that shows the layout reads the same saved copy, so arranging in one place is seen in all.
const listeners = new Set<() => void>();
const parsed = new Map<string, { raw: string | null; layout: Partial<ViewLayout> | undefined }>();

function saved(deviceId: string) {
  let raw: string | null = null;
  try { raw = localStorage.getItem(layoutKey(deviceId)); } catch { /* No storage: the layout lasts until the page closes. */ }
  const known = parsed.get(deviceId);
  if (known && known.raw === raw) return known.layout;
  const entry = { raw, layout: readLayout(raw) };
  parsed.set(deviceId, entry);
  return entry.layout;
}

function save(deviceId: string, layout: ViewLayout) {
  const raw = JSON.stringify(layout);
  try { localStorage.setItem(layoutKey(deviceId), raw); } catch { /* Not kept: it starts from the computer's layout next time. */ }
  parsed.set(deviceId, { raw, layout });
  listeners.forEach(l => l());
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
};

/**
 * This viewer's layout of a computer's displays, kept in this browser only: which displays are shown together and where
 * each sits. It never reaches the computer.
 */
export function useViewLayout(deviceId: string, displays: ViewDisplay[]) {
  const stored = useSyncExternalStore(subscribe, () => saved(deviceId), () => undefined);
  const shape = displays.map(d => `${d.id}:${d.x}:${d.y}:${d.width}:${d.height}`).join("|");
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const layout = useMemo(() => reconcile(stored, displays), [stored, shape]);
  const update = useCallback((patch: Partial<ViewLayout>) => save(deviceId, { ...layout, ...patch }), [layout, deviceId]);
  return [layout, update] as const;
}
