# English Proficiency Trainer v8

A mobile-first static website for Filipino learners who want practical English proficiency, with Filipino/Tagalog and Bisaya support.

## What changed in v8

- Added a vocabulary accuracy layer: no fake-word presentation.
- Rebuilt the Word Bank as reviewed learner equivalents instead of simple hard-coded one-word translations.
- Added accuracy notes for context-sensitive words like `concern`, `hold`, `issue`, `since`, and `deadline`.
- Added a new **Accuracy Notes** section explaining why some entries use borrowed words.
- Added a **Flag** button so questionable words can be saved in the learner account notes for review.
- Kept the guided learning path, quizzes, grammar clinic, speaking lab, writing coach, shadowing, practice hub, mistake notebook, review deck, and local account system.

## Accuracy policy

This project treats Filipino/Tagalog and Bisaya as support languages for learning English. It does not claim that every English word has one perfect translation. Many work and technology terms are commonly borrowed in real speech, so the app labels entries as practical learner equivalents and includes usage notes.

Recommended checking sources:

- KWF Diksiyonaryo ng Wikang Filipino: https://kwfdiksiyonaryo.ph/
- Binisaya Cebuano Dictionary: https://www.binisaya.com/cebuano
- Cebuano for Beginners, University of Hawaiʻi Press: https://manifold.uhpress.hawaii.edu/read/cebuano-for-beginners/section/0e267f60-22f4-42ca-9cd9-581b1f1f4a9c

## GitHub Pages deployment

1. Create a GitHub repository.
2. Upload all files in this folder.
3. Go to **Settings → Pages**.
4. Choose the main branch and root folder.
5. Open the Pages URL after GitHub builds it.

## Local account note

The current account system saves progress in the same browser using localStorage. For real cross-device login and saved accounts, connect Firebase Authentication and Firestore using the included `firebase-setup.md` guidance.

## Files

- `index.html` — app structure
- `styles.css` — mobile-first layout and UI
- `script.js` — learning tools and local progress
- `firebase-setup.md` — future backend setup notes
- `prompt.md` — improved build prompt for future updates
- `.nojekyll` — GitHub Pages compatibility
