import { useNavigate } from "react-router-dom";
import "./login.css";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="loginPage">
      <div className="loginCard">
        <h2>Welcome Back,<br />Log In!</h2>
        <input type="text" placeholder="User ID" />
        <input type="password" placeholder="Password" />
        <button onClick={() => navigate("/dashboard")}>
          Login
        </button>
      </div>
    </div>
  );
}
