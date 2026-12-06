export type QueryFilters=Record<string,string>;export function queryKey(filters:QueryFilters):string{
 // Intentional bug: equivalent filters with different insertion order get different cache keys.
 return JSON.stringify(filters);
}