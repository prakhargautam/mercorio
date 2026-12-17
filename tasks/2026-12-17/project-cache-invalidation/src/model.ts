export type QueryKey=string[];export function invalidationsForProject(id:string):QueryKey[]{
 // Intentional bug: only the detail cache is invalidated; project lists keep stale data.
 return [["project",id]];
}