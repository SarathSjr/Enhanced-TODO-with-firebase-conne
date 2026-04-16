import { useState } from "react";
import { auth, db } from "../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";

function Login({ setPage, setUser }) {
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin() {
    if (!email || !password) {
      alert("All fields are required");
      return;
    }

    try {
      
      const res = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      const user = res.user;

      // 📦 Step 2: Fetch user data from Firestore
      const userRef = doc(db, "users", user.uid);
      const snap = await getDoc(userRef);

      let username;

      // 🛠️ Step 3: Handle missing user document (auto-fix)
      if (!snap.exists()) {
        username = email.split("@")[0]; // fallback username

        await setDoc(userRef, {
          username,
          email: user.email,
          createdAt: new Date(),
        });
      } else {
        username = snap.data().username;
      }

      // ✅ Step 4: Set user in state
      setUser({
        uid: user.uid,
        username,
      });

      // 🚀 Step 5: Navigate to home
      setPage("home");

    } catch (err) {
      console.log("ERROR:", err.code);

      // 🎯 Clean error handling (single alert only)
      switch (err.code) {
        case "auth/wrong-password":
          alert("Wrong password");
          break;
        case "auth/user-not-found":
          alert("User not found");
          break;
        case "auth/invalid-credential":
          alert("Invalid email or password");
          break;
        case "auth/invalid-email":
          alert("Invalid email format");
          break;
        default:
          alert("Login failed");
      }
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Login</h2>

        <input
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>

        <p className="switch" onClick={() => setPage("register")}>
          Create new account
        </p>
      </div>
    </div>
  );
}

export default Login;