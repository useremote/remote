import { useEffect, useMemo, useState } from "react";
import { Button } from "@cloudflare/kumo/components/button";
import { Checkbox } from "@cloudflare/kumo/components/checkbox";
import { DropdownMenu } from "@cloudflare/kumo/components/dropdown";
import { Switch } from "@cloudflare/kumo/components/switch";
import { ArrowsOutCardinalIcon, MonitorIcon, PlusIcon, XIcon } from "@phosphor-icons/react";
import type { ViewDisplay } from "@remote/shared/displays";
import { DisplayLayout } from "@remote/ui/display-layout";
import { selectDisplay, editDisplays } from "../lib/stream";
import { groupDisplays, hostPlacements, streamedDisplay, toggleSelected, toViewDisplays } from "../lib/monitor-layout";
import { useViewLayout } from "../lib/use-view-layout";
import { isOwnerAccount } from "../lib/owner";
import { toasts, useStore } from "../lib/store";
import { SettingRow } from "./common";
import type { Health } from "../lib/types";

/** The displays of one computer and this viewer's layout of them. */
export function useMonitorView(id: string) {
  const list = useStore(s => s.devices.find(d => d.id === id)?.displays);
  const displays = useMemo(() => toViewDisplays(list), [list]);
  const [layout, update] = useViewLayout(id, displays);
  return { displays, layout, update };
}

/** The layout editor as a settings row, for the session settings popup. Anyone watching can arrange their view. */
export function ArrangeDisplays({ id }: { id: string }) {
  const { displays, layout, update } = useMonitorView(id);
  const [open, setOpen] = useState(false);
  return <>
    <SettingRow label="Monitor layout" help={displays.length < 2 ? "Needs two or more displays." : "Where each display sits in your view. The computer's own layout stays as it is."}>
      <Button variant="secondary" disabled={displays.length < 2} onClick={() => setOpen(true)}>Arrange monitors</Button>
    </SettingRow>
    <ArrangeDialog open={open} onOpenChange={setOpen} displays={displays} layout={layout} update={update} />
  </>;
}

function ArrangeDialog({ open, onOpenChange, displays, layout, update }: {
  open: boolean; onOpenChange: (o: boolean) => void; displays: ViewDisplay[];
  layout: ReturnType<typeof useMonitorView>["layout"]; update: ReturnType<typeof useMonitorView>["update"];
}) {
  return <DisplayLayout open={open} onOpenChange={onOpenChange} displays={displays} placed={layout.placed}
    hostPlaced={hostPlacements(displays)} onApply={placed => update({ placed })} />;
}

/** A row of the monitor menu. In the multiple monitors view it carries a checkbox on its left. */
function MonitorRow({ display, active, multi, checked, disabled, onPick, onToggle, remove }: {
  display: { id: string; label: string }; active: boolean; multi: boolean; checked: boolean; disabled: boolean;
  onPick: () => void; onToggle: () => void; remove?: { label: string; disabled: string; run: () => void };
}) {
  return <DropdownMenu.Item selected={!multi && active} disabled={multi ? false : disabled} closeOnClick={!multi}
    {...(multi ? { role: "menuitemcheckbox", "aria-checked": checked } : {})}
    onClick={multi ? onToggle : onPick}
    onKeyDown={e => { if (remove && !remove.disabled && (e.key === "Delete" || e.key === "Backspace")) { e.preventDefault(); remove.run(); } }}>
    <span className="flex w-full items-center gap-2">
      {multi && <span aria-hidden className="pointer-events-none flex"><Checkbox aria-label={display.label} checked={checked} /></span>}
      <span className="min-w-0 flex-1 truncate">{display.label}</span>
      {remove && <Button variant="ghost" size="xs" shape="square" aria-label={remove.label} title={remove.disabled || remove.label}
        disabled={!!remove.disabled} icon={<XIcon />} tabIndex={-1}
        onPointerDown={e => e.stopPropagation()}
        onClick={e => { e.stopPropagation(); e.preventDefault(); remove.run(); }} />}
    </span>
  </DropdownMenu.Item>;
}

export function MonitorPicker({ id, selected, reason, offer }: {
  id: string; selected: number; reason: string; offer?: Health["virtualDisplay"];
}) {
  const me = useStore(s => s.me);
  const { displays, layout, update } = useMonitorView(id);
  const [arranging, setArranging] = useState(false);
  const [changing, setChanging] = useState(false);
  const { physical, virtual } = groupDisplays(displays);
  const screens = offer?.screens ?? [];
  // Only the owner adds or removes a virtual display (the dashboard and the host check it again), and only while the
  // stream may change displays. Everyone else is not offered the controls at all; the owner sees why they are off.
  const mayManage = isOwnerAccount(me) && !!offer;
  const disabled = reason || (changing ? "Changing displays." : "");
  const manageReason = disabled || offer?.reason || (!offer?.screens ? "This host does not offer virtual displays." :
    offer.state === "unavailable" ? "Virtual displays unavailable." : "");
  const apply = (change: "add" | { remove: number }) => {
    editDisplays(id, change);
    setChanging(true);
    window.setTimeout(() => setChanging(false), 2200);
  };
  const full = screens.length >= 64;
  const rowFor = (d: ViewDisplay) => {
    const screen = screens.find(s => s.stream === Number(d.id));
    const only = screens.length < 2;
    return <MonitorRow key={d.id} display={d} active={Number(d.id) === selected} multi={layout.multi} checked={layout.selected.includes(d.id)}
      disabled={!!disabled} onPick={() => selectDisplay(id, d.id)}
      onToggle={() => update({ selected: toggleSelected(layout.selected, d.id, displays) })}
      remove={d.virtual && mayManage && screen ? { label: `Remove ${d.label}`, disabled: manageReason || (only ? "Keep one display active." : ""), run: () => apply({ remove: screen.id }) } : undefined} />;
  };
  useEffect(() => {
    if (offer?.error) toasts.add({ title: offer.error, timeout: 6000 });
  }, [offer?.error]);
  // The multiple monitors view carries one stream for now: it follows the first display that is checked.
  useEffect(() => {
    if (!layout.multi || !displays.length || reason) return;
    const target = streamedDisplay(layout.selected, String(selected), displays);
    if (target !== String(selected) && !(selected === -1 && displays.find(d => d.primary)?.id === target)) selectDisplay(id, target);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [layout.multi, layout.selected.join(",")]);
  return <>
    <DropdownMenu>
      <DropdownMenu.Trigger render={<Button variant="ghost" shape="square" aria-label="Select monitor" icon={<MonitorIcon />} />} />
      <DropdownMenu.Content align="end" className="max-h-[75svh] w-72 overflow-y-auto">
        <DropdownMenu.Group>
          <DropdownMenu.Label>Monitors</DropdownMenu.Label>
          {displays.length > 1 && physical.length > 0 && !layout.multi && <MonitorRow display={{ id: "-1", label: "Primary monitor" }} active={selected === -1}
            multi={false} checked={false} disabled={!!disabled} onPick={() => selectDisplay(id, "-1")} onToggle={() => {}} />}
          {physical.map(rowFor)}
        </DropdownMenu.Group>
        {virtual.length > 0 && <>
          <DropdownMenu.Separator />
          <DropdownMenu.Group>
            <DropdownMenu.Label>Virtual displays</DropdownMenu.Label>
            {virtual.map(rowFor)}
          </DropdownMenu.Group>
        </>}
        <DropdownMenu.Separator />
        <DropdownMenu.Item icon={<ArrowsOutCardinalIcon />} disabled={displays.length < 2} onClick={() => setArranging(true)}>Arrange monitors</DropdownMenu.Item>
        {mayManage && <DropdownMenu.Item icon={<PlusIcon />} disabled={!!manageReason || full} onClick={() => apply("add")}>Add virtual display</DropdownMenu.Item>}
        {mayManage && (manageReason || full) && <div className="px-3 py-1 text-sm text-kumo-subtle">{manageReason || "Host display limit reached."}</div>}
        {offer?.error && <div role="alert" className="px-3 py-1 text-sm text-kumo-danger">{offer.error}</div>}
        <DropdownMenu.Separator />
        <DropdownMenu.Item closeOnClick={false} role="menuitemcheckbox" aria-checked={layout.multi} onClick={() => update({ multi: !layout.multi })}>
          <span className="flex w-full items-center justify-between gap-3">
            <span>Multiple monitors</span>
            <span aria-hidden className="pointer-events-none flex"><Switch aria-label="Multiple monitors" checked={layout.multi} /></span>
          </span>
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
    <ArrangeDialog open={arranging} onOpenChange={setArranging} displays={displays} layout={layout} update={update} />
  </>;
}
