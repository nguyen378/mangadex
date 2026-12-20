
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-analytics.js";
  import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyDaEQv1p2ZenpUe7ZiC_Djv6fdFElsVybY",
    authDomain: "mangadex-87ec4.firebaseapp.com",
    projectId: "mangadex-87ec4",
    storageBucket: "mangadex-87ec4.firebasestorage.app",
    messagingSenderId: "537711002897",
    appId: "1:537711002897:web:280ba2c3d9ad11844838b0",
    measurementId: "G-K44SSFM7M9"
  };

  // Initialize Firebase
  export const app = initializeApp(firebaseConfig);
  export const auth = getAuth(app);
  const analytics = getAnalytics(app);
