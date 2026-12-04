export function backAction(drawerOpen:boolean):"close-drawer"|"navigate"{
 // Intentional bug: browser Back always leaves the current route, even with the drawer open.
 return"navigate";
}