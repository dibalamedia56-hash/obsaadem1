# Security Specification — OBSA ADEM Portfolio & Admin Dashboard

## 1. Data Invariants
1. Public visitors can read published portfolio content (`siteSettings/profile`, `projects`, `articles`, `gallery`, `socialLinks`) and submit new `contactMessages` with `status: "new"` and `createdAt == request.time`.
2. Public visitors and unverified/non-admin users can NEVER create, update, or delete any portfolio content (`siteSettings`, `projects`, `articles`, `gallery`, `socialLinks`).
3. Public visitors and unauthenticated or non-admin users can NEVER read, list, update, or delete `contactMessages` (protecting visitor PII such as names and emails).
4. Nobody can write to `/admins/{uid}` from the client SDK to prevent privilege escalation.
5. All string fields enforce bounded `.size()` limits, all document IDs match `^[a-zA-Z0-9_\\-]+$`, and all timestamps strictly validate against `request.time`.

## 2. "Dirty Dozen" Attack Payloads (Expected: `PERMISSION_DENIED`)
1. Unauthenticated `setDoc` on `siteSettings/profile` attempting to hijack `contactEmail`.
2. Signed-in non-admin Google user updating `projects/ethiogpt` `url` to a phishing domain.
3. Signed-in admin with `email_verified: false` attempting a write to `articles`.
4. Unauthenticated user calling `getDocs(collection(db, 'contactMessages'))` to scrape visitor emails.
5. Signed-in non-admin user attempting `setDoc` on `admins/<uid>` with `{ role: 'admin' }`.
6. Public visitor submitting `contactMessages` with `status: 'reviewed'` instead of `'new'`.
7. Public visitor submitting `contactMessages` with a shadow field `isAdminNote: true`.
8. Public visitor submitting `contactMessages` with a forged past `createdAt` timestamp.
9. Admin submitting `projects` with an oversized `description` > 2500 characters or invalid document ID `../../etc`.
10. Admin submitting `projects` with an invalid category `'Crypto'` outside the enum.
11. Unauthenticated user deleting a `gallery` document.
12. Public visitor attempting `updateDoc` on `contactMessages/{id}` to alter another visitor's message.
