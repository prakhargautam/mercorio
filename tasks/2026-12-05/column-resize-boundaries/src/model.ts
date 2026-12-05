export function resizeColumn(width:number,delta:number,min:number,max:number):number{
 // Intentional bug: resizing can exceed configured minimum and maximum widths.
 return width+delta;
}