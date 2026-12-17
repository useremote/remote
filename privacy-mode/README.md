# Privacy mode

In-progress Dev work based on Remote `128b7b8` and engine `934189ed` added an Owner-only control to the session toolbar. The dashboard checked host support and Owner identity before forwarding the command over the host WebSocket. The host used click-through black overlays on physical monitors and excluded those windows from capture on supported Windows builds. It refreshed the overlays when monitor bounds changed and cleared them when the stream ended or Remote locked. The engine exempted the overlay window class from its settings-window capture and input protection.

The feature was removed from the app. These removal patches reverse the privacy-mode changes when applied with `git apply -R` in the corresponding repository against compatible source. The Remote patch also preserves the original mixed privacy and color test; the color tests continued on Dev.
