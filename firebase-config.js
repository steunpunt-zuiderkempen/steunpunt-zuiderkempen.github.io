
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyD-WbyuWsrcnnT7foBmUfIsOTrACebryQQ",
  authDomain: "steunpunt-zuiderkempen.firebaseapp.com",
  projectId: "steunpunt-zuiderkempen",
  storageBucket: "steunpunt-zuiderkempen.firebasestorage.app",
  messagingSenderId: "327270893798",
  appId: "1:327270893798:web:254f5058d25f5f8e76d327"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

auth.languageCode = "nl";

export { app, auth, db };
