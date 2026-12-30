---
'@sveltier/ui': patch
---

`Dialog`, `Sheet` and the modal `NavigationDrawer` stay inside the window when they hold more than fits: the body scrolls, and the title and the actions stay in place. Before, the panel grew past the window and the rest could not be reached.
