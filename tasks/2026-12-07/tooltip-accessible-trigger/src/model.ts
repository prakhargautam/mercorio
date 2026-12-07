export function shouldShowTooltip(pointerOver:boolean,focused:boolean):boolean{
 // Intentional bug: keyboard focus is ignored; tooltip only follows pointer hover.
 return pointerOver;
}