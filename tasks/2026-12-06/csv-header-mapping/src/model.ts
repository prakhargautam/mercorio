const aliases:Record<string,string>={"full name":"name","email address":"email","team":"team"};export function mapHeaders(headerLine:string):string[]{
 // Intentional bug: a UTF-8 BOM is left on the first header and prevents its alias from matching.
 return headerLine.split(",").map(value=>aliases[value.trim().toLowerCase()]??"unknown");
}