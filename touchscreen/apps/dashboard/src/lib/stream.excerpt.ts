// Excerpts of apps/dashboard/src/lib/stream.ts at dev 0b026b1. Not a runnable file.

// --- imports and Player field
import { nativeTouchOn, NativeTouches, onPicture } from "./native-touch";
  /** Whether the computer takes native touch (the server's intro). Until it says so, fingers use mouse emulation. */
  nativeTouch: boolean;

// --- input(): fingers, pointer handlers
  // Touch input: Native touch. Each finger is a contact of the remote computer's touch screen, at the point the
  // absolute mouse would go. A finger keeps the path it started on, whatever the setting says meanwhile.
  const fingers = new NativeTouches(send);
  const native = (e: PointerEvent) => e.pointerType === "touch" && (fingers.owns(e.pointerId) || nativeTouchOn(prefs().touch_input, player.nativeTouch));
  const target = (e: PointerEvent) => pointerTarget(e.clientX, e.clientY, canvas.getBoundingClientRect(), canvas.width, canvas.height, prefs().stream_scale === "fill");
  const motion = new RelativeMotion();
    fingers.cancelAll(allowed());
  const move = (e: PointerEvent) => {
    if (!allowed()) return;
    const s = prefs();
    const touch = e.pointerType === "touch";
    if (document.pointerLockElement || (touch && !s.touch_screen)) {
      const scale = touch ? s.touch_sensitivity : Math.min(3, Math.max(0.1, s.mouse_sensitivity));
      const dx = touch ? e.clientX - x : e.movementX;
      const dy = touch ? e.clientY - y : e.movementY;
      const [mx, my] = motion.move(dx, dy, scale);
      if (mx || my) send("relative " + mx + " " + my);
    } else {
      motion.reset();
      const [px, py] = pointerTarget(e.clientX, e.clientY, canvas.getBoundingClientRect(), canvas.width, canvas.height, s.stream_scale === "fill");
      send("move " + px + " " + py);
    }
    x = e.clientX;
    y = e.clientY;
  };
  canvas.onpointermove = e => {
    if (!native(e)) return move(e);
    if (allowed()) fingers.move(e.pointerId, ...target(e), e.pressure);
  };
  canvas.onpointerdown = e => {
    canvas.focus();
    if (!allowed()) return;
    canvas.setPointerCapture(e.pointerId);
    if (native(e)) {
      const cover = prefs().stream_scale === "fill";
      const inside = onPicture(e.clientX, e.clientY, canvas.getBoundingClientRect(), canvas.width, canvas.height, cover);
      return fingers.down(e.pointerId, ...target(e), e.pressure, inside);
    }
    if (e.pointerType === "touch") motion.reset();
    x = e.clientX;
    y = e.clientY;
    move(e);
    if (e.button >= 0 && e.button <= 4) {
      buttons.add(e.button + 1);
      send("press " + (e.button + 1));
    }
  };
  canvas.onpointerup = e => {
    if (fingers.owns(e.pointerId)) {
      if (allowed()) fingers.up(e.pointerId, ...target(e));
      return;
    }
    if (buttons.delete(e.button + 1) && allowed()) send("release " + (e.button + 1));
  };
  canvas.onpointercancel = e => {
    if (!fingers.owns(e.pointerId)) return canvas.blur();
    if (allowed()) fingers.cancel(e.pointerId);
  };
    fingers.cancelAll(false);

// --- handshake and intro
      canvas, settingsKey, access: requestedAccess, permissions: impliedPermissions("view"), nativeTouch: false, liveTune: false,
      screenWidth, screenHeight, touch: navigator.maxTouchPoints > 0, access: requestedAccess, decoders, replaceSession,
        player.nativeTouch = intro.nativeTouch === true;
