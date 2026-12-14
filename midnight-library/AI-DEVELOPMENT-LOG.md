# AI-Assisted Development Log — CSE-2340 MP5–MP6

Name:Mohammad Fahim Hasan
id:C253005(3AM)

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
Automated checks I ran: `npm run lint`, `npm run build`, and a browser smoke test of `/`, `/login`, `/register`, `/dashboard` (redirects to `/login` when signed out), `/notes` and an unknown URL (404 page) on desktop and mobile widths; entering a non-`@ac.bd` email on the login form shows the domain error.

Live Firebase tests (**tick only after you really do them on the deployed site**):
- [ ] Register with an `@ac.bd` email and receive the verification email
- [ ] Login refused before verification; works after verification
- [ ] Page refresh keeps me signed in
- [ ] Note create / list / edit / delete
- [ ] Second account cannot see my notes
- [ ] Sign out blocks `/dashboard` and `/notes`

## 5. Error investigated and fixed
**Problem:** the notes query used `where('userId', '==', uid)` together with `orderBy('createdAt', 'desc')`. Firestore requires a composite index for that combination, so the notes list fails with a "query requires an index" error until an index is created.
**Investigation:** reviewed the query against Firestore's indexing rules and the error behaviour.
**Fix:** removed `orderBy` from the query and sort the results by `createdAt` in `src/services/notes.js`, handling the short moment when a server timestamp is still pending.
*(If you hit a different error while testing, replace this section with your own.)*

## 6. Personal reflection
`<Write 3–5 sentences in your own words: what you learned about React Router, protected routes, Firebase Auth, email verification and Firestore security rules, what was hard, and what you would improve.>`
