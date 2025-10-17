import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Login = () => {
  const [form, setForm] = useState({ username:"", password:"" });
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e)=>setForm(prev=>({...prev,[e.target.name]:e.target.value}));

  const handleSubmit = (e)=>{
    e.preventDefault();
    const res = login(form);
    if(res.success){
      if(res.user?.role==="admin") navigate("/admin");
      else navigate("/products");
    } else setError(res.msg || "Invalid credentials");
  };

  return (
    <div className="container mt-5" style={{maxWidth:"400px"}}>
      <h3>Login</h3>
      <form onSubmit={handleSubmit}>
        {error && <p className="text-danger">{error}</p>}
        <div className="mb-2"><label>Username</label><input className="form-control" name="username" value={form.username} onChange={handleChange} required/></div>
        <div className="mb-2"><label>Password</label><input type="password" className="form-control" name="password" value={form.password} onChange={handleChange} required/></div>
        <button className="btn btn-primary w-100">Login</button>
      </form>
      <br></br>
      {/* <p className="mt-3"><strong>Admin:</strong> admin/admin123 <br/><strong>User:</strong> user/user123</p> */}
    </div>
  );
};

export default Login;
