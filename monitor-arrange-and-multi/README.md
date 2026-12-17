# Arrange monitors and Multiple monitors

Arrange monitors opened the shared DisplayLayout editor from the monitor menu and Session settings. It saved tile positions in this browser and never applied them to the host. The desktop app also uses the shared editor for host display changes.

Multiple monitors added a checkbox to each monitor row. The viewer remembered the checked displays, kept the current stream while its display was checked, and otherwise selected the first checked display. Multi-display streaming was missing. The transport carried one display at a time.

MonitorPicker and ArrangeDisplays used useViewLayout to store each device's layout under remote.monitors.<deviceId>. SessionPage mounted both entry points. The snapshots include those entry points, shared editor code, and the viewer and layout tests. This was uncommitted dev work based on 128b7b8.
