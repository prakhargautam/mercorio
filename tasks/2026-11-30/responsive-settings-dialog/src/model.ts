export function shouldCloseFromBackdrop(targetIsBackdrop:boolean):boolean{
  // Intentional bug: every click inside the dialog bubbles up and closes it.
  return true;
}
