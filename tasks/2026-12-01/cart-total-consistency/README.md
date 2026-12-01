# Keep cart totals consistent with promotions

## Task brief
This synthetic checkout applies a percentage promotion to the merchandise subtotal and accidentally discounts shipping too. Correct the calculation so eligible items are discounted first, shipping is added afterward, and quantity changes update the total.

## Setup
Requires Node.js 20+.

```sh
npm install
npm run dev
npm test
```

The cart has two sample products, a 10% promotion, and $5 shipping.

## Work plan and completion checks
1. Compare the displayed total with the item subtotal, discount, and shipping.
2. Reproduce shipping being discounted along with merchandise.
3. Calculate the promotion against eligible merchandise only, then add shipping.
4. Check that changing notebook quantity updates the total.
5. Run tests for promotion, quantity change, and discount boundaries.

Done when the total equals discounted merchandise plus the full shipping charge and remains correct after quantity changes.

## Narration script
“I’ll reconcile the checkout total with its item, promotion, and shipping rows. I’ll trace the calculation, apply the promotion only to eligible merchandise, and test that quantity changes and an excessive discount do not create an invalid total.”

All product names and prices are synthetic. Check the official Project Odin Writer Guidelines before recording or submitting.
