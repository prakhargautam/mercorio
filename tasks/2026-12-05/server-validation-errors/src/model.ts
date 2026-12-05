export type ServerErrors=Record<string,string>;export type FormErrors={email?:string;phoneNumber?:string;summary?:string};export function mapServerErrors(errors:ServerErrors):FormErrors{
 // Intentional bug: API snake_case keys do not match the form's camelCase field names.
 return errors as FormErrors;
}