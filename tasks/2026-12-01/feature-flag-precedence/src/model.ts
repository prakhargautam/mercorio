export type FlagConfig = { organization?: boolean; user?: boolean; default: boolean };
export function resolveFlag(config: FlagConfig): boolean {
 // Intentional bug: false is treated as if no user override was supplied.
 return config.user || config.organization || config.default;
}
