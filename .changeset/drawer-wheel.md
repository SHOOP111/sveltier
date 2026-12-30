---
'@sveltier/ui': patch
---

`NavigationDrawer` passes the wheel on to the page when it has nothing to scroll. Before, Chrome kept the wheel in a short navigation, and the page did not move while the pointer was over it. A navigation that does scroll now passes the wheel on at its end as well; set `overscroll-behavior: contain` on `.sv-navigation-drawer__content` to keep it.
