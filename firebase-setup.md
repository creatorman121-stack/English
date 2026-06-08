# Firebase Setup Plan for Real Accounts

The current app is GitHub Pages-ready and static. Local accounts save progress only in the same browser. To make progress follow the learner across devices, connect Firebase Authentication and Firestore.

## Suggested Firebase structure

Authentication:
- Enable Email/Password sign-in.
- Use each user UID as the progress document ID.

Firestore collection:

```text
users/{uid}/profile/main
users/{uid}/progress/main
users/{uid}/logs/{logId}
users/{uid}/mistakes/{mistakeId}
users/{uid}/reviewCards/{cardId}
```

## Security rules idea

Each user should only read and write their own data:

```js
match /users/{userId}/{document=**} {
  allow read, write: if request.auth != null && request.auth.uid == userId;
}
```

## Developer upgrade steps

1. Create Firebase project.
2. Add a web app and copy the Firebase config.
3. Enable Email/Password Authentication.
4. Create Firestore Database.
5. Replace local account functions with Firebase Auth functions.
6. Replace localStorage save/load with Firestore sync.
7. Keep JSON export/import as backup.
8. Test login, logout, sync, and security rules before publishing.

Never publish Firebase Admin SDK keys in GitHub Pages. Client Firebase config is allowed, but security must be enforced with Firestore rules.
