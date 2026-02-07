import { useState } from "react";
import { auth, googleProvider } from "../firebase/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";

export const Auth = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

 /*    console.log("Inloggad:", auth?.currentUser?.email); */

  const signInWithPassword = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      console.log("testar signIn", auth?.currentUser?.email);
    } catch (err) {
      console.error(err);
    }
  };

  const signInWithGoogle = async () => {
    console.log("kör SignInwithGoogle");
    try {
      await signInWithPopup(auth, googleProvider);
      /* console.log("loggar in med google", auth?.currentUser?.displayName); */
    } catch (err) {
      console.error(er);
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      console.log("loggar ut");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <input
        placeholder="Password"
        type="password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <section id="whenSignedOut">
        <button id="signInButton" onClick={signInWithPassword}>
          Logga in
        </button>
        <br></br> <br></br>
        <button onClick={signInWithGoogle}>Logga in med google</button>
      </section>
      <section></section>

      <br></br>

      <div id="userDetails">
        Kul att se dig här {auth?.currentUser?.displayName}
      </div>

      <button onClick={logout} id="signOutButton">
        Logga ut här
      </button>
    </div>
  );
};
