
import { initializeApp } from "firebase/app";
import { getAuth, GithubAuthProvider, signInWithPopup } from "firebase/auth";



const firebaseConfig = {
  apiKey: "AIzaSyCGRlPD5EhLH5YN8FoLG-DIvFgYy6vfJR8",
  authDomain: "myapp-3a725.firebaseapp.com",
  projectId: "myapp-3a725",
  storageBucket: "myapp-3a725.firebasestorage.app",
  messagingSenderId: "348439274279",
  appId: "1:348439274279:web:5c3c4912d4566d42033f02",
  measurementId: "G-YVJK02XGXS",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const githubProvider = new GithubAuthProvider();


export const signInWithGitHub = async () => {
  try {
    const result = await signInWithPopup(auth, githubProvider);
    const user = result.user;
    console.log("Logged in with GitHub:", user);
    return user;
  } catch (error) {
    console.error("GitHub Login Error:", error);
  }
};

export default app;
