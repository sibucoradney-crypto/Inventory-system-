import React, { useState } from "react";
import axios from "axios";

function SignupForm({ registerUrl }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setMessage("Please fill both fields.");
      return;
    }

    try {
      const res = await axios.post(
        registerUrl,
        { username: username.trim(), password: password.trim() },
        { headers: { "Content-Type": "application/json" } }
      );
      setMessage(res.data.message);
      setSuccess(res.data.success);
      if (res.data.success) {
        setUsername("");
        setPassword("");
      }
    } catch (err) {
      console.error(err);
      setMessage("Server error. Try again later.");
      setSuccess(false);
    }
  };

  return (
    <div className="card p-4 mb-4">
      <h3>Signup</h3>
      {message && (
        <div className={`mb-3 ${success ? "text-success" : "text-danger"}`}>
          {message}
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="form-control mb-3"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" className="btn btn-primary w-100">
          Signup
        </button>
      </form>
    </div>
  );
}

export default SignupForm;
