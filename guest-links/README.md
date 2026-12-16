# Guest links

A link the owner could create for a device, so someone without an account could watch or use it.

What it did:

- A Share dialog on a device, also reachable from the command palette ("Create guest link"), made a link with a label, View Only or full control, an expiry, a use count and an option to ask the owner before each use.
- The Users page could give a person the Guest role.
- `actions.createGuestLink` and `backend.createGuestLink` carried the request. The `GuestLink` and `GuestLinkRequest` types described it.

It was removed in `1078ee7`, which replaced it with invitations by access level (Full Access, User Access or View Only) for a named person. The server now answers `/guest`, `/join`, `/share` and `/player` with 410.

`removal.diff` holds the guest hunks from that commit: the Share dialog, palette entry, backend and store functions, types and the Guest role choice. Apply it in reverse near the commit below.

Last whole on dev at `e98a2a7`, the parent of `1078ee7`.
