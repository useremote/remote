# Moonlight Web settings

Controls from the Moonlight Web engine that the native engine cannot use. They were removed in `a2ca2b7`.

What was there:

- Server: HTTP and HTTPS port, start at sign-in, certificate sign-in, pairing requests from the internet.
- Network: internet access, UPnP, one shared UDP port, STUN server, transport mode (WebRTC media or data channel over UDP or TCP, WebSocket Secure), network priority marking, automatic address detection, plain-HTTP approval for a TV and how long it lasts.
- Sessions: several devices on one stream and what they may do, a viewer's microphone, turning off other screens on the virtual display, locking the screen after Remote Desktop, the host keyboard layout for the touch keyboard.
- Diagnostics: debug mode and detailed logs.
- Device: quit the app when the stream ends, turn off other screens.
- Browser: microphone on or off and its quality, and the on-screen controller for touch (mode, size, opacity, vibration, what a touch outside it does).

Useful later: the on-screen controller and microphone settings fit a touch or voice feature, and the multi-device options fit shared sessions.

`removal.diff` holds the removed field definitions, defaults, server key list and doc rows. `docs/settings.md` in that diff maps each key to the upstream setting.

Last whole on dev at `5c26d31`, the parent of `a2ca2b7`.
