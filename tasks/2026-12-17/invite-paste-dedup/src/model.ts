export function parseInviteEmails(input:string):string[]{
 // Intentional bug: only commas split entries; pasted lines and duplicates are left unchanged.
 return input.split(",").map(value=>value.trim()).filter(Boolean);
}