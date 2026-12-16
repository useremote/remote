// Pieces of apps/dashboard/src/pages/session.tsx at 128b7b8. Not a standalone file.

// The lock itself. Pointer lock with unadjusted movement, falling back to a plain lock. It only ran with Gaming mode on.
  const lock = useCallback(async () => {
    const el = screenRef.current;
    if (!el) return;
    if (settings.gaming_mode && canInput) {
      try {
        await (el.requestPointerLock as (o?: { unadjustedMovement?: boolean }) => Promise<void>)({ unadjustedMovement: true });
      } catch {
        try {
          await el.requestPointerLock();
        } catch {
          /* pointer lock unavailable */
        }
      }
    }
    setToolbarHidden(true);
  }, [settings.gaming_mode, canInput]);


// The screen's click handler. In full screen a click locked and hid the toolbar. In a window Gaming mode locked on click.
        onClick={() => {
          if (fullscreen && toolbarHidden === false) lock();
          // Gaming mode captures the mouse in a window too.
          else if (!fullscreen && settings.gaming_mode && canInput && !document.pointerLockElement) screenRef.current?.requestPointerLock?.()?.catch?.(() => {});
        }}

// Entering full screen called `await lock();` after requesting keyboard lock.
