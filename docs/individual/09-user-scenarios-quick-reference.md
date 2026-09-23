# User scenarios — quick reference (EN / BN)

## Daily shop flow

| Step | English | Bengali (summary) |
|------|---------|-------------------|
| 1 | Add product with bag size and default cost/TP | পণ্য যোগ — ব্যাগ সাইজ, cost/TP |
| 2 | Purchase bags from supplier | ক্রয় — ব্যাগ সংখ্যা |
| 3 | Sell khucra or full bag on counter | Sell Counter — খুচরা বা পূর্ণ ব্যাগ |
| 4 | Check wallet and supplier due | Wallet ও supplier due |

## Common questions

### I renamed a product — can I still sell?

**Yes.** Same SKU and stock; only the name changed.

### I “deleted” a product — where did stock go?

**Still in the system.** Archive hides it from the counter. Sell stock first or wait for purchase-edit feature to reduce qty.

### Why can’t I change email in Shop Details?

**Email is your login.** Changing it would break sign-in unless we add a separate “change email” flow.

### Full bag not selected on counter?

Default should be **Full bag** after deploy (PR #78). Hard refresh if old UI cached.

### Stuck on “App is updating”?

Wait for deploy or ask admin to run unlock script (doc 06). Hard refresh browser.

### TP vs cost on purchase

**Cost** = book/accounting. **TP** = supplier payout when DUAL pricing. Wallet cash out = what you **paid**, not always full TP.

## Planned staff messages (archive block)

| EN | BN |
|----|-----|
| Cannot archive — stock remains. Sell or fix purchase qty first. | আর্কাইভ করা যাবে না — স্টক আছে। আগে বিক্রি বা ক্রয় সংখ্যা ঠিক করুন। |

Last updated: 2026-09-23
