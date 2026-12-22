import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "TVUJ_API_KEY",
  authDomain: "TVUJ_PROJEKT.firebaseapp.com",
  databaseURL: "https://TVUJ_PROJEKT-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "TVUJ_PROJEKT",
  storageBucket: "TVUJ_PROJEKT.appspot.com",
  messagingSenderId: "TVOJE_SENDER_ID",
  appId: "TVOJE_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = getAuth(app);