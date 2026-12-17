export type QueuedAction={id:string;createdAt:number;label:string};export function readyToReplay(queue:QueuedAction[],completedIds:string[]):QueuedAction[]{
 // Intentional bug: completed actions are skipped, but remaining work replays in arbitrary queue order.
 return queue.filter(action=>!completedIds.includes(action.id));
}