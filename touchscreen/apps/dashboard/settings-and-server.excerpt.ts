// Excerpts at dev 0b026b1. Not runnable.

// apps/dashboard/src/lib/settings.ts
  needs?: "touch" | "tearing" | "microphone";
  { section: "Keyboard, mouse and touch", key: "touch_input", label: "Touch input", tip: "Native touch needs Windows 10 or later.", control: "select", options: [["emulation", "Mouse emulation"], ["native", "Native touch"]], needs: "touch" },
  { section: "Keyboard, mouse and touch", key: "touch_screen", label: "Direct touch", control: "switch", when: on("touch_input", "emulation"), needs: "touch" },
  { section: "Keyboard, mouse and touch", key: "touch_sensitivity", label: "Pointer sensitivity", control: "number", min: 0.5, max: 5, step: 0.1, unit: "×", when: on("touch_input", "emulation"), needs: "touch" },

// apps/dashboard/src/lib/types.ts
  /** "emulation": fingers drive the mouse (touch_screen picks absolute or trackpad). "native": each finger is a touch contact. */
  touch_input: "emulation",
  touch_screen: false,
  touch_sensitivity: 2.2,

// apps/dashboard/src/components/scope-settings.tsx
  if (field.needs === "touch" && !(navigator.maxTouchPoints > 0)) return "This screen has no touch input.";

// apps/dashboard/server/devices.ts
 * app and engine take native touch lines; an older host drops them, so its viewers keep mouse emulation. */
      // A host that didn't say it takes native touch would drop it: not sent, and not activity.
      else if (line.startsWith("touch ") && !host.health?.nativeTouch) return;
  // `nativeTouch` tells the page whether fingers may go as native touch; otherwise they drive the mouse.

// apps/dashboard/server/settings.ts
  safe.touch = raw.touch === true;
