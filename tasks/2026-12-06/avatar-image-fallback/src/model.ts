export function showAvatarFallback(source:string,failedSource:string):boolean{
 // Intentional bug: once any image fails, every later profile also shows initials.
 return Boolean(failedSource);
}