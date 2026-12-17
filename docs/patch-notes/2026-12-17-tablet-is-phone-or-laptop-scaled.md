Strand: Maths

## 2026-12-17 — Tablets: upright is the mobile view, sideways is the desktop view

There is no separate tablet design now. A tablet held upright shows the phone's design scaled up to the screen; held sideways it shows the laptop's design shrunk to fit. On a touch tablet the page tells the browser to lay out at 480px wide (upright) or 1366px wide (sideways) and the browser scales it, so every layout rule sees the phone or the laptop it was designed for, and rotating switches between them. Without a touch screen, a browser window held upright up to 1180px wide counts as a phone. The landing menu's View as now offers Auto, Mobile and Desktop.

Agent: Claude Code
Notes: Branch claude/lucid-einstein-6o9fwc. Applies to every tool, not just the Studio. Not tried on a real tablet (only headless Chromium, with the widths the tag gives): the scaling by the viewport tag, including when the tablet is rotated, needs a look on an iPad. The old tablet branches in ToolShell, DecisionShell and the worked-example stepper are now never taken and can be deleted in a later pass.
