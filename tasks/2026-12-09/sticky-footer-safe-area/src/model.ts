export type ActionMetrics={bottom:number;contentPadding:number};export function actionMetrics(footerHeight:number,safeAreaInset:number):ActionMetrics{
 // Intentional bug: safe-area inset is ignored, leaving content and action bar under the home indicator.
 return {bottom:0,contentPadding:footerHeight};
}