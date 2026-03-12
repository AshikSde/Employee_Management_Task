import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");
    setLoading(true);

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/auth/login/",
        form
      );

      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);

      navigate("/dashboard");
    } catch {
      setError("Invalid username or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`

      *{box-sizing:border-box;font-family:Segoe UI}

      body{
        margin:0;
        background:linear-gradient(135deg,#667eea,#764ba2);
      }

      .auth-container{
        min-height:100vh;
        display:flex;
        align-items:center;
        justify-content:center;
        padding:20px;
      }

      .auth-card{
        width:100%;
        max-width:420px;
        background:white;
        border-radius:16px;
        padding:40px 30px;
        box-shadow:0 15px 40px rgba(0,0,0,.2);
        animation:fade .4s ease;
      }

      @keyframes fade{
        from{opacity:0;transform:translateY(15px)}
        to{opacity:1;transform:translateY(0)}
      }

      .title{
        text-align:center;
        font-size:26px;
        font-weight:700;
        margin-bottom:25px;
      }

      .input{
        width:100%;
        height:46px;
        padding:10px 14px;
        border-radius:10px;
        border:1px solid #ddd;
        margin-bottom:15px;
        font-size:14px;
      }

      .input:focus{
        outline:none;
        border-color:#667eea;
        box-shadow:0 0 0 2px rgba(102,126,234,.2);
      }

      .btn{
        width:100%;
        height:46px;
        border:none;
        border-radius:10px;
        background:linear-gradient(135deg,#667eea,#764ba2);
        color:white;
        font-weight:600;
        cursor:pointer;
      }

      .btn:hover{
        transform:translateY(-2px);
      }

      .btn:disabled{
        opacity:.7;
      }

      .error{
        color:red;
        text-align:center;
        margin-bottom:10px;
        font-size:14px;
      }

      .switch{
        text-align:center;
        margin-top:15px;
        font-size:14px;
      }

      .switch a{
        color:#667eea;
        text-decoration:none;
        font-weight:600;
      }

      .switch a:hover{
        text-decoration:underline;
      }

      @media(max-width:480px){
        .auth-card{
          padding:30px 20px;
        }
      }

      `}</style>

      <div className="auth-container">

        <div className="auth-card">

          <div className="title">Employee Portal Login</div>

          {error && <div className="error">{error}</div>}

          <input
            className="input"
            placeholder="Username"
            onChange={(e) =>
              setForm({ ...form, username: e.target.value })
            }
          />

          <input
            type="password"
            className="input"
            placeholder="Password"
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <button
            className="btn"
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <div className="switch">
            Don't have an account? <Link to="/register">Register</Link>
          </div>

        </div>

      </div>
    </>
  );
}

export default Login;