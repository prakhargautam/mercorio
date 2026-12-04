export type PanelResult={name:string;status:"loading"|"success"|"error";value?:number};export function dashboardState(panels:PanelResult[]):"loading"|"error"|"ready"{
 // Intentional bug: one failed panel replaces the whole dashboard with an error state.
 if(panels.some(panel=>panel.status==="error"))return"error";if(panels.some(panel=>panel.status==="loading"))return"loading";return"ready";}