---
'@sveltier/ui': patch
---

`Splitter` ends a drag when it becomes `disabled`: the pane stays where it is, and `onchange` reports its size once if it changed.
