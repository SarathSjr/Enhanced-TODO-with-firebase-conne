import { useState } from "react";
import { auth, db } from "../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { setDoc, doc } from "firebase/firestore";

function Register({ setPage }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleRegister() {
    if (!username || !email || !password) {
      alert("All fields are required");
      return;
    }

    try {
      const res = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      const user = res.user;

      await setDoc(doc(db, "users", user.uid), {
        username,
        email,
        createdAt: new Date(),
      });

      alert("Registered successfully");
      setPage("login");

    } catch (err) {
      if (err.code === "auth/email-already-in-use") {
        alert("Email already registered. Please login.");
      } else if (err.code === "auth/invalid-email") {
        alert("Invalid email format");
      } else if (err.code === "auth/weak-password") {
        alert("Password should be at least 6 characters");
      } else {
        alert("Registration failed");
      }
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Register</h2>

        <input
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleRegister}>Register</button>

        <p className="switch" onClick={() => setPage("login")}>
          Already have an account?
        </p>
      </div>
    </div>
  );
}

export default Register;