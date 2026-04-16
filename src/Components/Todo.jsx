import { useEffect, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";

function Todo({ user }) {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);

  const capitalizedName = user.username[0].toUpperCase() + user.username.slice(1);


  async function fetchTodos() {
    const snapshot = await getDocs(
      collection(db, "users", user.uid, "todos")
    );

    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setTodos(data);
  }

  useEffect(() => {
    fetchTodos();
  }, []);

  async function handleAdd() {
    if (!text.trim()) return;

    await addDoc(collection(db, "users", user.uid, "todos"), {
      text,
      completed: false,
      createdAt: new Date(),
    });

    setText("");
    fetchTodos();
  }

  async function handleToggle(todo) {
    await updateDoc(
      doc(db, "users", user.uid, "todos", todo.id),
      {
        completed: !todo.completed,
      }
    );

    fetchTodos();
  }

  async function handleDelete(id) {
    await deleteDoc(doc(db, "users", user.uid, "todos", id));
    fetchTodos();
  }

  return (
    <div className="todo-page">

      <div className="todo-card">
        <p className="welcome-text">
          Hello {capitalizedName}, here are your todos 👋
        </p>
        <h2>TODO LIST</h2>

        <form
          className="todo-input"
          onSubmit={(e) => {
            e.preventDefault(); // prevent page reload
            handleAdd();
          }}
        >
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter your todo here"
          />

          <button type="submit">Submit</button>
        </form>

        <div className="todo-list">
          <h3>Todos:</h3>

          {/* ✅ EMPTY STATE */}
          {todos.length === 0 ? (
            <div className="empty-state">
              <p>✨ Add your first task</p>
            </div>
          ) : (
            <ul>
              {todos.map((todo) => (
                <li key={todo.id}>
                  <span className={todo.completed ? "completed" : ""}>
                    {todo.text}
                  </span>

                  <div className="actions">
                    {!todo.completed && (
                      <button onClick={() => handleToggle(todo)}>✔</button>
                    )}
                      <button onClick={() => handleDelete(todo.id)}>❌</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="footer">
        © {new Date().getFullYear()} Sarath. All rights reserved.
      </div>

    </div>
  );
}

export default Todo;