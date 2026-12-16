# OIDC single sign-on

Sign in with an OpenID Connect identity provider, as an extra way in beside passkeys and passwords.

What it did:

- The owner set an issuer URL, client ID and client secret under Account, Authentication.
- `GET /api/auth/sso/start` sent the browser to the provider. `/auth/oidc/callback` finished the flow with PKCE, state and nonce.
- The owner was matched by verified email on first use, then by the provider's subject id.
- It also confirmed the owner's identity before opening a terminal (`POST /api/auth/reverify/sso` and `/finish`), asking the provider for a fresh login (`prompt=login`, `max_age=0`) and checking `auth_time`.

Files:

- `oidc.ts` is the whole server module as it was.
- `removal.diff` holds every hunk removed from the other files: routes in `auth.ts`, the cookie and pending-step kinds, the store type, the account form, the sign-in button, the terminal return handler, the tests and the docs. Apply it in reverse (`git apply -R`) from the repository root to a checkout near the last commit below.

Last whole on dev at `128b7b8`. Removed from dev after that.

To bring it back, restore `oidc.ts` into `apps/dashboard/server/`, reverse the diff, and read `docs/security.md` and `docs/post-quantum.md` in that commit for the security notes on provider trust.
