# Campus Workspace — CSE-2340 Mini Project 5–6

A React single-page application where students sign in with a **verified institutional email (@ac.bd)** and keep **private notes** stored in Firebase Firestore. It extends the earlier Secure Login Portal / Midnight Library project (the Library, Book Details and Reading pages are kept).

- **GitHub repository:** `https://github.com/mohammadfahimhasan/midnight-library`
- **Live application:** `https://midnight-library-silk.vercel.app`

## Features
- React + Vite SPA with React Router: `/` (Home), `/login`, `/register`, `/dashboard`, `/notes`, `*` (Not found). Extra pages kept from the earlier project: `/library`, `/book/:id`, `/read/:id`, `/profile`.
- Shared `Layout` (navigation + footer), active-page highlight in the navbar, signed-in email and **Sign out** in the navigation (desktop and mobile menu).
- Reusable components: `Navbar`, `Footer`, `PageHeading`, `SummaryCard`, `NoteForm`, `NoteItem`, `ProtectedRoute`. Data and handlers are passed with props; interactive behaviour uses React state.
- ShadCN/ui components used: `Button`, `Card`, `Input`, `Textarea`, `Label`, `Alert`, `Dialog` (delete confirmation) — in `src/components/ui`.
- Responsive layout (mobile menu, fluid grids) and clear success/error messages.
- Email/password registration and login, **only `@ac.bd` emails** (subdomains such as `student@iiuc.ac.bd` are accepted). Checked in the UI and again in Firestore rules.
- Email verification is sent at registration; unverified users cannot sign in or open private pages. A "Resend verification email" button appears if the account is not verified yet.
- Auth state is tracked with `onAuthStateChanged`, so refreshing the browser keeps a valid user signed in.
- `/dashboard` and `/notes` are protected; unauthenticated users are redirected to `/login`. Sign-out ends the session and returns to `/login`.
- Firestore collection **`notes`** (the only collection) with fields `title` (string), `content` (string), `userId` (UID string), `createdAt` (Timestamp). Create, list, edit, delete and search — each user only sees and changes their own notes.
- No passwords or tokens are stored by the app in Firestore or localStorage.

## Installation
```bash
npm install
cp .env.example .env        # Windows PowerShell: Copy-Item .env.example .env
npm run dev
```
Other scripts: `npm run build`, `npm run preview`, `npm run lint`.

## Environment variables
Fill the six values in `.env` from Firebase Console → Project settings → General → Your apps → Web app → SDK setup and configuration:

```
VITE_FIREBASE_API_KEY
VITE_FIREBASE_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID
```
`.env.example` contains placeholders only. The real `.env` is listed in `.gitignore` and must **not** be committed or placed in the submitted ZIP. Restart `npm run dev` after editing `.env`.

## Firebase configuration
1. Firebase Console → create/select a project → add a **Web app**.
2. Authentication → Sign-in method → enable **Email/Password**.
3. Authentication → Settings → **Authorized domains** → add your deployed domain (e.g. `your-app.vercel.app`).
4. Build → **Firestore Database** → create a database.
5. Firestore → **Rules** → paste the rules below (same as `firestore.rules`) → **Publish**.

No composite index is needed: notes are filtered by `userId` and sorted in the browser.

## Firestore security rules
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    function institutionalUser() {
      return request.auth != null
        && request.auth.token.email_verified == true
        && request.auth.token.email.lower().matches('.*@([a-z0-9-]+\\.)*ac\\.bd$');
    }

    function validNote(data) {
      return data.keys().hasOnly(['title', 'content', 'userId', 'createdAt'])
        && data.keys().hasAll(['title', 'content', 'userId', 'createdAt'])
        && data.title is string && data.title.size() > 0 && data.title.size() <= 120
        && data.content is string && data.content.size() > 0 && data.content.size() <= 12000;
    }

    match /notes/{noteId} {
      allow read: if institutionalUser()
        && resource.data.userId == request.auth.uid;

      allow create: if institutionalUser()
        && validNote(request.resource.data)
        && request.resource.data.userId == request.auth.uid
        && request.resource.data.createdAt == request.time;

      allow update: if institutionalUser()
        && resource.data.userId == request.auth.uid
        && validNote(request.resource.data)
        && request.resource.data.userId == resource.data.userId
        && request.resource.data.createdAt == resource.data.createdAt;

      allow delete: if institutionalUser()
        && resource.data.userId == request.auth.uid;
    }
  }
}
```
Publishing the rules in Firebase Console is required — the local file alone does not protect the database.

## Deployment (Vercel)
1. Push the project to GitHub (without `.env`, `node_modules`, `dist`).
2. Import the repository in Vercel (Framework preset: Vite, build `npm run build`, output `dist`).
3. Add the six `VITE_FIREBASE_*` variables in Vercel → Settings → Environment Variables, then redeploy.
4. `vercel.json` rewrites every path to `index.html`, so `/dashboard`, `/notes` etc. work on refresh.
5. Add the Vercel domain to Firebase **Authorized domains**.

## Test checklist (run on the live site)
- [ ] Non-`@ac.bd` email is rejected on register and login.
- [ ] Register with an `@ac.bd` email → verification email arrives.
- [ ] Login before verifying is refused; after verifying, login works.
- [ ] Refresh `/dashboard` and `/notes` → still signed in.
- [ ] Create, edit, delete a note; check the document in Firestore has `title`, `content`, `userId`, `createdAt`.
- [ ] A second account cannot see the first account's notes.
- [ ] Sign out → `/dashboard` and `/notes` redirect to `/login`.
- [ ] Direct links such as `/notes` and an unknown path (404 page) work on the deployed site.
