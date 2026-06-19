import { initializeApp }
from "firebase/app";

import {

  getAuth,

  setPersistence,
  browserLocalPersistence,

  createUserWithEmailAndPassword,

  signInWithEmailAndPassword,

  signOut,

  GoogleAuthProvider,
  signInWithPopup,

} from "firebase/auth";

/* FIREBASE CONFIG */
const firebaseConfig = {

  apiKey:
    import.meta.env.VITE_FIREBASE_API_KEY,

  authDomain:
    import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,

  projectId:
    import.meta.env.VITE_FIREBASE_PROJECT_ID,

  appId:
    import.meta.env.VITE_FIREBASE_APP_ID,
};

/* INITIALIZE FIREBASE */
const app =
  initializeApp(firebaseConfig);

/* AUTH */
export const auth =
  getAuth(app);

/* KEEP USER LOGGED IN */
setPersistence(
  auth,
  browserLocalPersistence
)
.then(() => {

  console.log(
    "Firebase persistence enabled"
  );

})
.catch((error) => {

  console.log(error);
});

/* GOOGLE PROVIDER */
export const googleProvider =
  new GoogleAuthProvider();

/* REGISTER USER */
export const registerUser =
  (email, password) =>

    createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

/* LOGIN USER */
export const loginUser =
  (email, password) =>

    signInWithEmailAndPassword(
      auth,
      email,
      password
    );

/* LOGOUT USER */
export const logoutUser = () =>

  signOut(auth);

/* GOOGLE LOGIN */
export const loginWithGoogle = () =>

  signInWithPopup(
    auth,
    googleProvider
  );