import{describe,expect,it}from'vitest';import{shouldCloseFromBackdrop}from'../src/model';
describe('dialog backdrop dismissal',()=>{it('closes when the backdrop itself is clicked',()=>expect(shouldCloseFromBackdrop(true)).toBe(true));it('stays open when dialog content is clicked',()=>expect(shouldCloseFromBackdrop(false)).toBe(false));});
