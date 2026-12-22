import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDD5ibqXoGHm3nGghyRD3fht0alvXiygHo",
  authDomain: "vlak-jizdenky.firebaseapp.com",
  databaseURL: "https://vlak-jizdenky-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "vlak-jizdenky",
  storageBucket: "vlak-jizdenky.firebasestorage.app",
  messagingSenderId: "184794196602",
  appId: "1:184794196602:web:abbdee47ec12fff72fe9c3"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = getAuth(app);
