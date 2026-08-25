import { useState } from "react";
import AuthPage from "./pages/AuthPage";
import Workspace from "./Workspace";

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("sf_token"));
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("sf_user") || "null"),
  );
  const authenticate = (data) => {
    localStorage.setItem("sf_token", data.token);
    localStorage.setItem("sf_user", JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
  };
  const logout = () => {
    localStorage.clear();
    setToken(null);
    setUser(null);
  };
  return token ? (
    <Workspace token={token} user={user} onLogout={logout} />
  ) : (
    <AuthPage onAuth={authenticate} />
  );
}
