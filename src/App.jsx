import { useState } from "react";
import Login from "./Components/Login";
import Register from "./Components/Register";
import Todo from "./Components/Todo";

function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);

  return (
    <>
      {page === "login" && (
        <Login setPage={setPage} setUser={setUser} />
      )}

      {page === "register" && (
        <Register setPage={setPage} />
      )}

      {page === "home" && (
        <Todo user={user} />
      )}
    </>
  );
}

export default App;