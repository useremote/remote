# Organizations with multiple owners

Status: idea only. Nothing here is built.

## The problem

Remote has one Owner per server. The Owner can do everything. Admins and Users sit below. This works for one person or one household. It does not work when one server hosts several groups that should not share control. Examples are a studio with two client teams, or a school with several classes.

## The idea

One Remote server hosts several organizations. Each organization has its own devices, members, invites and settings. Each organization has one or more Owners. An Owner of one organization has no rights in another.

Admins and Users keep their current meaning, but only inside their organization.

## What an organization owns

- Devices: the machines it registers and the sessions on them.
- Members: who belongs, and their role (Owner, Admin, User).
- Invites: links and codes created by its Owners and Admins.
- Settings: session defaults, access rules and sign-in options.
- History: who connected to which device, and when. Only that organization's members can read it.

Nothing moves between organizations. A device belongs to one organization.

## Several owners

Owners share control. Some rules need to be fixed before any build:

- Who can add an Owner? Proposal: any Owner can add one. The new Owner gets full rights at once.
- Who can remove an Owner? Proposal: an Owner can remove another Owner, but not themselves in a way that leaves no Owner.
- Who can transfer ownership? Proposal: transfer needs the current Owner's action and the new person's acceptance.
- Can an Owner demote themselves? Yes, but only if another Owner still exists.

## Protecting the last owner

An organization must always have at least one Owner. The server should refuse any action that would leave zero Owners. This includes:

- Removing the last Owner.
- Demoting the last Owner.
- Deleting the account of the last Owner.

If an organization loses all its Owners, it should not be silently taken over. A server-level operator could recover it, and that path needs its own design. Until then, the organization is locked and read-only.

## Server level

A server-level admin role may exist. It creates organizations and can see that they exist. It should not read an organization's devices or history by default. This keeps the boundary between organizations real.

## Open questions

- Does a person need one account across all organizations, or one account per organization?
- How does a person switch between organizations in the app?
- Can an organization be split or merged later?
- Should Owners see audit history of other Owners' actions? Proposal: yes, and the history is append-only.
- What happens to an organization's devices when it is deleted?
- Does billing or device limits apply per organization?
- How do existing single-owner servers move to this model? Proposal: the current server becomes one organization with its current Owner.

## Why not now

This changes the data model, the permission checks and the sign-in flow. It is large. It should wait until the single-owner model is stable and the roles are well tested.
