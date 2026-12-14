 # AI-Assisted Development Log — CSE-2340 MP5–MP6

Name: Mohammad Fahim Hasan
ID: C253005 (3AM)

## 1. Task understanding
Extend my earlier Secure Login Portal / Midnight Library project into a Campus Workspace: a React SPA (Vite + React Router + ShadCN/ui) with a landing page, login/registration, a protected dashboard and a protected notes page (MP5), then connect it to Firebase so that only email-verified `@ac.bd` users can sign in and manage their own notes in a single Firestore collection called `notes` (MP6).

## 2. AI assistance used
An AI assistant (Claude) was used to compare my project against the assignment sheet, find gaps, and suggest/draft code for: reusable components (`PageHeading`, `SummaryCard`, `NoteForm`, `NoteItem`), the ShadCN `Dialog`/`Alert`/`Textarea` components, the notes service, auth-context changes and the Firestore rules. I read, ran and reviewed the generated code and I am responsible for being able to explain it.

## 3. Implementation decisions
- Kept the Midnight Library pages so the project clearly extends the earlier work; added Campus Workspace landing, dashboard and notes.
- Used a shared `Layout` with `<Outlet />` so navigation and footer are written once.
- Used the real ShadCN components (`Button`, `Card`, `Input`, `Textarea`, `Label`, `Alert`, `Dialog`) instead of hand-written look-alikes.
- Domain check (`@ac.bd`, subdomains allowed) lives in one helper, `src/lib/email.js`, used by login, register, route protection and the auth listener; Firestore rules repeat the check.
- Auth state comes from `onAuthStateChanged`; unverified users are signed out immediately.
- Notes are queried with `where('userId', '==', uid)` and sorted in the browser to avoid needing a composite index.
- Firebase config only in `VITE_FIREBASE_*` variables; `.env` is git-ignored and `.env.example` is submitted.

## 4. Testing performed
Automated checks: `npm run lint` (0 errors) and `npm run build` (successful) were run on a clean install.

Live Firebase tests on the deployed site:
- [x] Register with an `@ac.bd` email and receive the verification email
- [ ] Login refused before verification; works after verification
- [ ] Page refresh keeps me signed in
- [ ] Note create / list / edit / delete
- [ ] Second account cannot see my notes
- [ ] Sign out blocks `/dashboard` and `/notes`

## 5. Error investigated and fixed
**Problem:** the notes query used `where('userId', '==', uid)` together with `orderBy('createdAt', 'desc')`. Firestore requires a composite index for that combination, so the notes list fails with a "query requires an index" error until an index is created.
**Investigation:** while reviewing the notes query against Firestore's indexing rules, I realised that combining `where()` and `orderBy()` on different fields requires a composite index, so I fixed it before it failed in production.
**Fix:** removed `orderBy` from the query and sort the results by `createdAt` in `src/services/notes.js`, handling the short moment when a server timestamp is still pending.

## 6. Personal reflection
In this project I learned that a protected route only controls what the user sees, so the real protection must also be in the Firestore security rules. I used ProtectedRoute with React Router to redirect signed-out users to /login, and onAuthStateChanged so that a verified user stays signed in after a page refresh. Email verification taught me that creating an account is not enough: the app signs the user out until the email is verified, and the rules also check email_verified. The hardest part was understanding the Firestore rules, because every note must match the signed-in user's userId and the rules must be published in the Firebase Console. If I continue this project, I would add pagination for notes, a password reset option, and automated tests.
