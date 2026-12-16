Settings table rows and field entries as they were at `128b7b8`.

`apps/dashboard/src/lib/settings.ts`, session scope:

```ts
{ section: "Keyboard and mouse", key: "gaming_mode", label: "Gaming mode", control: "switch" },
```

Same file, global scope ("Defaults for new devices", advanced):

```ts
{ section: "Defaults for new devices", advanced: true, key: "gaming_mode", label: "Gaming mode", control: "switch" },
```

`apps/dashboard/src/lib/types.ts`: `gaming_mode: false` in `defaultGlobalSettings` and in `defaultSessionSettings`.

`docs/settings.md`:

- Global: `gaming_mode` (`false`): Pointer lock. The engine's page treats a missing key as on.
- Session: `gaming_mode` (`false`): Pointer lock. Only where the browser supports it.
