# Security Specification & Red-Team TDD for THE VEDORA

## 1. Data Invariants
1. A ShippingProfile under `/users/{userId}/profile/{docId}` can only be read or written by the authenticated, email-verified user whose `request.auth.uid == userId`, with `incoming().uid == userId`.
2. An Order under `/orders/{orderId}` can only be created by an authenticated, email-verified user setting `incoming().userId == request.auth.uid`, valid `orderNumber` (`^VED-[0-9]{6}$`), valid 10-digit Indian phone, valid 6-digit PIN code, server timestamps (`request.time`), and `orderStatus == 'confirmed'`.
3. Users cannot read or list orders belonging to any other `userId` (`resource.data.userId == request.auth.uid` on both `get` and `list`).
4. Orders in terminal status (`delivered` or `cancelled`) cannot be updated by non-admins.
5. Non-admin users can only cancel a `confirmed` order (cannot alter prices, `paymentStatus`, `paymentRef`, `userId`, `orderNumber`, or `createdAt`).

## 2. The Dirty Dozen Adversarial Payloads (Must Return PERMISSION_DENIED)
1. Unauthenticated read on `/orders/order1`
2. Unauthenticated write on `/orders/order1`
3. Unverified email write (`email_verified == false`) on `/orders/order1`
4. Identity spoofing: User A creates an order with `userId: "userB"`
5. Cross-user PII read: User A reads `/users/userB/profile/shipping`
6. Cross-user order list without `where('userId', '==', uid)`
7. Shadow field injection: Adding `isVerifiedAdmin: true` or `discountOverride: 999` on order create
8. Type/size poisoning: Injecting 2KB string into `customerName` or invalid `pincode: "ABC"`
9. Price tampering update: User A updates `grandTotalInr` from `540` to `1` on an existing order
10. State shortcutting: User A updates `orderStatus` from `confirmed` directly to `delivered`
11. Terminal lock bypass: User A attempts to modify an order whose `orderStatus == 'delivered'`
12. Timestamp forgery: Client supplies a backdated `createdAt` instead of `request.time`
