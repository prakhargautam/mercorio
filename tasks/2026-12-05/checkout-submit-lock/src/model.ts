export function canStartSubmission(isSubmitting:boolean):boolean{
 // Intentional bug: a second submit is allowed while the first request is pending.
 return true;
}