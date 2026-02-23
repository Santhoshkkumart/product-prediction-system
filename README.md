# Predex - Product Prediction System

Modern startup-style React + Tailwind + Firebase web app for rule-based product demand prediction.

## Tech stack
- React + Vite
- Tailwind CSS
- Firebase Authentication (email/password)
- Firestore database
- Chart.js + react-chartjs-2
- Framer Motion + Lucide Icons

## Features
- Beautiful glassmorphism UI with gradients, glow cards, and smooth animations
- Dark/Light theme toggle with persisted preference
- Auth page (Login + Signup)
- Dashboard with product KPIs
- Add Product form (Firestore write)
- Product List page with edit/delete
- Prediction page (logic-based demand badges + chart)
- Analytics page (doughnut + trend charts)
- Firebase Hosting-ready config

## Prediction logic
- Sales > 500: High demand
- Sales 200 to 500: Medium demand
- Sales < 200: Low demand

## Folder structure
```txt
.
|- public/
|- src/
|  |- components/
|  |  |- layout/
|  |  \- ui/
|  |- context/
|  |- firebase/
|  |- pages/
|  |- services/
|  |- utils/
|  |- App.jsx
|  |- index.css
|  \- main.jsx
|- .env.example
|- firebase.json
|- .firebaserc
|- package.json
```

## 1) Install and run locally
```bash
npm install
npm run dev
```
App runs on the Vite local URL (usually http://localhost:5173).

## 2) Firebase project setup (step-by-step)
1. Go to Firebase Console: https://console.firebase.google.com
2. Create a new project (or reuse existing).
3. Register a Web App in Project Settings.
4. Copy Firebase config values.
5. Duplicate `.env.example` as `.env` and fill the values.

### Enable Authentication
1. Open `Build -> Authentication`.
2. Click `Get started`.
3. Enable `Email/Password` sign-in method.

### Enable Firestore
1. Open `Build -> Firestore Database`.
2. Create database in production or test mode.
3. Choose a region.

Recommended starter Firestore security rules:
```txt
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /products/{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## 3) Firebase Hosting deployment
Install Firebase CLI globally if needed:
```bash
npm install -g firebase-tools
```

Login and initialize:
```bash
firebase login
firebase use --add
```

Build and deploy:
```bash
npm run build
firebase deploy --only hosting
```

The included `firebase.json` is already configured for SPA routing.

## Notes
- All Firebase calls are centralized in:
  - `src/firebase/config.js`
  - `src/services/productService.js`
- Authentication state is managed in:
  - `src/context/AuthContext.jsx`
- Prediction rules are centralized in:
  - `src/utils/prediction.js`
