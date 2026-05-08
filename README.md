# Telecom License Regulator

A modern React application for managing telecom license applications with AI-powered analysis and cloud storage.

## Features

- 📋 License application management
- 🔍 Real-time search and filtering
- 📊 License comparison tools
- 🤖 AI-powered compliance analysis and reporting
- ☁️ Cloud storage with Firebase
- 📈 Fee adjustment and tracking
- 📤 CSV export functionality

## Prerequisites

- Node.js (v18 or higher)
- Firebase project
- Gemini API key

## Setup

1. **Clone and install dependencies:**
   ```bash
   npm install
   ```

2. **Firebase Setup:**
   - Create a Firebase project at https://console.firebase.google.com/
   - Enable Firestore Database
   - Get your Firebase config from Project Settings

3. **Environment Variables:**
   - Copy `.env.local` and fill in your keys:
     ```
     # Firebase Configuration
     VITE_FIREBASE_API_KEY=your_firebase_api_key_here
     VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
     VITE_FIREBASE_PROJECT_ID=your_project_id
     VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
     VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
     VITE_FIREBASE_APP_ID=your_app_id

     # Gemini API Key
     VITE_GEMINI_API_KEY=your_gemini_api_key_here
     ```

4. **Run locally:**
   ```bash
   npm run dev
   ```
   Open http://localhost:3000

## Deployment to Netlify

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify:**
   - Connect your GitHub repository to Netlify
   - The `netlify.toml` file will automatically configure the build settings
   - Add environment variables in Netlify dashboard:
     - `VITE_FIREBASE_API_KEY`
     - `VITE_FIREBASE_AUTH_DOMAIN`
     - `VITE_FIREBASE_PROJECT_ID`
     - `VITE_FIREBASE_STORAGE_BUCKET`
     - `VITE_FIREBASE_MESSAGING_SENDER_ID`
     - `VITE_FIREBASE_APP_ID`
     - `GEMINI_API_KEY`

3. **Configure Firebase Security:**
   - Set up Firestore security rules for your domain
   - Example rules:
     ```javascript
     rules_version = '2';
     service cloud.firestore {
       match /databases/{database}/documents {
         match /licenses/{license} {
           allow read, write: if true; // For demo - restrict in production
         }
       }
     }
     ```

4. **Domain Setup:**
   - Netlify will provide a random URL initially
   - Add a custom domain if needed
   - Update Firebase auth domain settings if using custom domain

## Usage

- **Add Licenses:** Click "Add License" to create new applications
- **Search:** Use the search bar to filter licenses
- **Compare:** Select two licenses to compare side-by-side
- **AI Analysis:** Generate AI-powered reports and compliance checks
- **Export:** Download license data as CSV
- **Adjust Fees:** Modify base fees for different license types

## Tech Stack

- React 19
- TypeScript
- Vite
- Firebase/Firestore
- Google Gemini AI
- Tailwind CSS
