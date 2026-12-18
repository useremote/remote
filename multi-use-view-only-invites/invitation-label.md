# Invitation label

Original excerpts from Remote commit `61ae40c5f5390c8b42d75ce02aba272682bc9c38`.

The optional label helped the sender identify an unclaimed invitation in Users. The server trimmed it, limited it to 60 characters, and stored it with each grant. These excerpts show the removed implementation.

## `apps/dashboard/src/components/dialogs.tsx`

```ts
  const [hours, setHours] = useState("");
  const [label, setLabel] = useState("");
  const [busy, setBusy] = useState(false);
// ...
      setHours("");
      setLabel("");
      setInvite(null);
// ...
    // An Admin has every permission on every device, so none of that is sent for one.
    const named = label.trim() ? { label: label.trim() } : {};
    const result = await actions.inviteUser(makingAdmin
      ? { role: "Admin", deviceIds: [], allDevices: true, access: "user", hours: hoursValue, delivery: "copy", ...named }
      : { role: "User", deviceIds, allDevices: deviceIds.length === 0, access: access!, permissions: access === "view" ? { ...switches, elevated: false, terminal: false } : switches,
        hours: hoursValue, delivery: "copy", ...named });
    setBusy(false);
// ...
              <Input label="Label" description="Who it's for, so you can find it in Users." maxLength={60} autoComplete="off" value={label}
                onChange={(e) => setLabel(e.currentTarget.value)} />
              {owner && (
```

## `apps/dashboard/src/pages/users.tsx`

```ts

const invitationName = (i: OutgoingInvitation) => i.label || (i.role === "Admin" ? "Admin invitation" : "User invitation");

```

## `apps/dashboard/src/lib/backend.ts`

```ts
  /** Who it is for, up to 60 characters, to tell it apart in Users. Optional. */
  label?: string;
}
```

## `apps/dashboard/src/lib/types.ts`

```ts
  id: string;
  /** What the maker called it. Empty when they gave no label. */
  label: string;
```

## `apps/dashboard/server/invites.ts`

```ts
  "POST /api/invitations": async (req, res) => {
    const body = await jsonBody<{ deviceId: string; deviceIds: string[]; allDevices?: boolean; access: Access; permissions?: Record<string, unknown>; hours: number; delivery: string; role?: string; pin: string; label?: unknown }>(req);
    const { access, hours, delivery } = body;
// ...
    if (body.pin !== undefined) throw new HttpError(400, "Remote generates the PIN.");
    if (body.label !== undefined && (typeof body.label !== "string" || text(body.label).length > 60)) throw new HttpError(400, "Enter a label of up to 60 characters.");
    const label = text(body.label);
    if (!administrator(load(), cookies(req)[config.sessionCookie])) throw invalid();
// ...
        expiresAt: null, hours, pin: pinHash, pinTries: 0, pinBound: true, createdBy: who.id, createdAt: now,
        ...(label ? { label } : {}), ...(sealed ? { sealed } : {}),
        // Explicit, so a dashboard that reads a missing value as on (before elevated keys were opt-in) agrees (A-1).
// ...
    });
    activity(revoked.owner.id, revoked.who.name, "User", "Invitation cancelled", revoked.grant.label || revoked.username || "Unclaimed link", revoked.grant.deviceId, clientAddress(req), revoked.grant.userId);
    send(res, 204);
// ...
    send(res, 200, what === "link" ? { url: config.origin + "/invitation#" + secret.token } : { pin: secret.pin });
    activity(d.owner.id, who.name, "Invite", what === "link" ? "Invitation link copied" : "Invitation PIN copied", list[0].label || "Link", list[0].deviceId, clientAddress(req));
  },
// ...
    return {
      id, label: first.label ?? "", role: first.role ?? "User",
      createdBy: { id: first.createdBy ?? "", name: nameOf(d, first.createdBy), you: first.createdBy === viewer },
```

## `apps/dashboard/server/store.ts`

```ts
  createdAt?: number;
  /** A name the maker gave the invitation, to tell it apart in Users. Not secret. */
  label?: string;
```
