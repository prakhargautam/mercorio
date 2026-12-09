export type ObserverLike={observe:(target:Element)=>void;unobserve:(target:Element)=>void};export function observePanel(observer:ObserverLike,target:Element):()=>void{observer.observe(target);
 // Intentional bug: the subscription is never removed when the component unmounts.
 return()=>{};
}