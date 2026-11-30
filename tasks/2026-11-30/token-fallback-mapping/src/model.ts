export function resolveToken(name:string,tokens:Record<string,string>,fallback:string):string|undefined{
  // Intentional bug: missing legacy tokens return undefined and leave components unstyled.
  return tokens[name];
}
