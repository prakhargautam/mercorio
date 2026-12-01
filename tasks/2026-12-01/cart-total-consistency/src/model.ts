export type CartLine = { name: string; unitPrice: number; quantity: number };
export function calculateTotal(lines: CartLine[], discountPercent: number, shipping: number): number {
 const subtotal = lines.reduce((sum,line)=>sum+line.unitPrice*line.quantity,0);
 // Intentional bug: discount is applied to shipping too.
 return Math.max(0, Math.round((subtotal + shipping) * (1-discountPercent/100) * 100)/100);
}
