export type Option={label:string;disabled?:boolean};
export function moveActiveOption(current:number,key:string,options:Option[]):number{
 // Intentional bug: disabled options can receive focus; Home and End are ignored.
 if(key==="ArrowDown")return(current+1)%options.length;
 return current;
}
