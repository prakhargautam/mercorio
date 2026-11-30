export function updateVisibleSelection(selected:string[],visible:string[],checked:boolean):string[]{
  // Intentional bug: selecting visible rows replaces the whole selection and loses hidden selections.
  return checked ? visible : selected.filter(id=>!visible.includes(id));
}
