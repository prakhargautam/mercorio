export function countGraphemes(value:string):number{
 // Intentional bug: UTF-16 code units overcount emoji and combining characters.
 return value.length;
}