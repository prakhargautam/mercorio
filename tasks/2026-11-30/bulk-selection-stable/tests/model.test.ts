import{describe,expect,it}from'vitest';import{updateVisibleSelection}from'../src/model';
describe('selection across filtered rows',()=>{it('adds a visible item without dropping selections from other filters',()=>expect(updateVisibleSelection(['b'],['a'],true)).toEqual(['b','a']));it('removes only the unchecked item',()=>expect(updateVisibleSelection(['a','b'],['a'],false)).toEqual(['b']));});
