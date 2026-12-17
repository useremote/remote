# Scrapped features

Code removed from Remote that may be worth bringing back. This branch holds nothing else and is never merged into dev. Each folder has its own README with what the feature did, why it went, and the dev commit where it was last whole.

| Folder | What it was | Last whole on dev |
| --- | --- | --- |
| `oidc-sso/` | Sign in with an OpenID Connect provider | `128b7b8` |
| `gaming-mode/` | A session switch that locked the mouse on connect | `128b7b8` |
| `guest-links/` | Share links for people without an account | `e98a2a7` |
| `moonlight-web-settings/` | Network, session and touch controller settings of the old engine | `5c26d31` |
| `privacy-mode/` | Owner-only physical monitor overlay during a session | Uncommitted work based on `128b7b8` |
| `monitor-arrange-and-multi/` | Browser monitor layout and monitor selection checkboxes | Uncommitted work based on `128b7b8` |
| `touchscreen/` | Touch screen input in the viewer: native touch contacts, direct touch and touch pointer sensitivity | `0b026b1` |

## Ideas

Ideas that were never built. Each folder has an `IDEA.md` with the goal, the open questions and the rules that would need to be decided.

| Folder | Idea |
| --- | --- |
| `organizations-multiple-owners/` | One server hosts several organizations, each with its own devices, members and one or more Owners |
| `multi-use-view-only-invites/` | An invite link several people can use, each with their own account and View Only access |

Look at a feature at its commit with `git show <commit>:<path>` on dev. Each `removal.diff` can be applied in reverse with `git apply -R` near that commit.
