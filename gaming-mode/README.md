# Gaming mode

A switch that captured the mouse for the whole session, so camera control worked in games. Added in `a2ca2b7`.

What it did:

- With it on, entering full screen or clicking the picture in a window requested pointer lock, with unadjusted movement when the browser allowed it.
- While locked the viewer sent relative mouse motion scaled by Mouse sensitivity. Holding Esc for one second freed the mouse in full screen.
- The default for new devices came from a global switch of the same name.

It was removed because a session setting that grabs the mouse the moment you connect gets in the way. The viewer now uses the normal cursor and has a Lock mouse button in the toolbar. Relative motion, sensitivity and the Esc exit stayed.

Files:

- `session-pointer-lock.tsx`: the lock function, the click handler and where full screen called it.
- `settings-entries.md`: the settings fields, defaults and doc rows.

Last whole on dev at `128b7b8`.
