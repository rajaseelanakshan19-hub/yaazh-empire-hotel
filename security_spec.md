# Security Specification & Payload TDD — Yaazh Empire Hotel

## 1. Data Invariants
1. **UserProfile (`/users/{userId}`)**:
   - Only the verified owner (`request.auth.uid == userId && request.auth.token.email_verified == true`) may read, create, or update their own profile document.
   - `uid` must strictly equal `request.auth.uid` and `userId`, and remain immutable on update.
   - `createdAt` must equal `request.time` on create and remain immutable on update; `updatedAt` must equal `request.time`.
   - Blanket `list` queries across `/users` are strictly denied (`allow list: if false;`) to prevent PII scraping.
2. **Reservation (`/bookings/{bookingId}`)**:
   - Only verified authenticated users may create reservations where `userId == request.auth.uid`, `status == 'requested'`, and `createdAt == request.time`.
   - `get` and `list` access strictly require `resource.data.userId == request.auth.uid` (no blanket signed-in reads).
   - Updates are restricted to owner cancellation (`status` transitioning from `'requested'` to `'cancelled'`, updating only `status` and `updatedAt`), locked once `'cancelled'`.
   - Client deletes are denied to preserve audit trails.

## 2. The "Dirty Dozen" Attack Payloads
1. Unauthenticated read of `/users/uid123` -> `PERMISSION_DENIED`
2. Unverified email user (`email_verified: false`) writing `/users/uid123` -> `PERMISSION_DENIED`
3. Cross-user read of `/users/otherUser` -> `PERMISSION_DENIED`
4. Blanket `list` query on `/users` -> `PERMISSION_DENIED`
5. Shadow field injection (`isAdmin: true`) on `/users/uid123` create -> `PERMISSION_DENIED`
6. Spoofed `uid` (`uid: "someoneElse"`) inside `/users/uid123` -> `PERMISSION_DENIED`
7. Client-forged `createdAt` timestamp (not `request.time`) on `/bookings/b1` -> `PERMISSION_DENIED`
8. Oversized `specialRequests` string (> 400 chars) on `/bookings/b1` -> `PERMISSION_DENIED`
9. Invalid `bookingId` with special characters (`../../evil`) -> `PERMISSION_DENIED`
10. Unscoped `list` query on `/bookings` without `where('userId', '==', auth.uid)` -> `PERMISSION_DENIED`
11. Mutating `estimatedTotalUsd` or `userId` during booking update -> `PERMISSION_DENIED`
12. Re-opening a `'cancelled'` reservation back to `'requested'` -> `PERMISSION_DENIED`
13. Unverified or impersonated review creation (`userId != auth.uid` or `rating: 99`) on `/reviews/r1` -> `PERMISSION_DENIED`
14. Deleting another guest's review on `/reviews/otherReview` -> `PERMISSION_DENIED`

3. **GuestReview (`/reviews/{reviewId}`)**:
   - Contains zero private PII (no email, phone, or address fields).
   - Signed-in guests may `get` and `list` only documents where `resource.data.status == 'published'`.
   - Verified authenticated users may create a review with `userId == request.auth.uid`, integer `rating` between `1` and `5`, `comment` between `5` and `600` chars, `status == 'published'`, and server timestamps (`createdAt == request.time`, `updatedAt == request.time`).
   - Only the verified original author (`resource.data.userId == request.auth.uid`) may delete their own review; updates are disabled to prevent post-publish tampering.
