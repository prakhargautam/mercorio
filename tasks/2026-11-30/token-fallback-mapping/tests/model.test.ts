import{describe,expect,it}from'vitest';import{resolveToken}from'../src/model';
describe('design token migration fallback',()=>{const tokens={accent:'#246'};it('resolves known tokens',()=>expect(resolveToken('accent',tokens,'#000')).toBe('#246'));it('uses fallback for a missing legacy token',()=>expect(resolveToken('panelSurface',tokens,'#fff')).toBe('#fff'));});
