# Touchscreen support

The session viewer let a touch screen drive the remote computer in two ways, chosen by the Touch input setting:

- Mouse emulation. Fingers moved the pointer like a trackpad, scaled by Pointer sensitivity (`touch_sensitivity`, 0.5 to 5). With Direct touch (`touch_screen`) a finger moved the pointer to the point it touched.
- Native touch. Each finger became a contact of the remote computer's own touch screen, through `touch <down|move|up|cancel> <id> <x> <y> [pressure]` lines on the input socket. Coordinates use the absolute mouse path's 0..10000 units, with up to 10 contacts.

## How it was wired in

- `src/lib/native-touch.ts` holds `NativeTouches` (contact slots, ignored fingers, cancel), `nativeTouchOn`, `onPicture` and `touchPressure`. `server/native-touch.test.ts` tests it.
- `stream.ts` created `NativeTouches` inside `input()`. `native(e)` picked the path per finger. `onpointermove`, `onpointerdown`, `onpointerup` and `onpointercancel` forwarded fingers to it, and `onblur` and the revoke callback cancelled them. In `move()`, a touch pointer without Direct touch sent `relative` lines scaled by `touch_sensitivity`.
- The handshake sent `touch: navigator.maxTouchPoints > 0`. The intro's `nativeTouch` flag set `player.nativeTouch`, which is false until the host says it takes touch lines.
- Settings: three rows under "Keyboard, mouse and touch" (`touch_input`, `touch_screen`, `touch_sensitivity`, each with `needs: "touch"`), their defaults in `types.ts`, and the "This screen has no touch input." check in `scope-settings.tsx`.
- Server: `devices.ts` dropped `touch ` lines from hosts whose health lacked `nativeTouch` and counted them as input. `settings.ts` stored the `touch` capability. `access.test.ts` covered the line format and the old-host case. The host app reported `nativeTouch` in its health, and `packages/engine-client` formatted the lines.

The excerpts are from dev `0b026b1`. The engine side was left as it was.
