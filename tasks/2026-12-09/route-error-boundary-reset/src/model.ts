export function shouldResetError(hasError:boolean,previousRoute:string,currentRoute:string):boolean{
 // Intentional bug: the fallback remains active after navigation to another route.
 return false;
}