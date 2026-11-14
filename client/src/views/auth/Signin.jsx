import React, { useEffect, useState } from "react";
import { toast } from "sonner";

import { VisibilityIcon, VisibilityOfIcon } from "../../svg/icons";
import "../../styles/views/signup.css";
import { signinService, verifySession } from "../../services/auth.service";

function Signin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    if (!email || !password) return toast.error("All fields are required");

    setLoading(true);

    try {
      const res = await signinService(email, password);
      if (!res.success) throw new Error(res.message);

      setLoading(false);
      window.location = "/chats";
      return;
    } catch (error) {
      setLoading(false);
      return toast.error(error.response?.data?.error?.message);
    }
  };

  useEffect(() => {
    const sVerify = async () => {
      const res = await verifySession();
      if (res.success) return (window.location = "/chats");

      return;
    };

    sVerify();
  }, []);

  return (
    <main className="signup">
      <div className="container">
        <form onSubmit={handleSubmit}>
          <h1 className="header first">Sign In</h1>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <div className="password_container">
            <input
              type={isPasswordVisible ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {isPasswordVisible ? (
              <span onClick={() => setIsPasswordVisible(!isPasswordVisible)}>
                <VisibilityIcon />
              </span>
            ) : (
              <span onClick={() => setIsPasswordVisible(!isPasswordVisible)}>
                <VisibilityOfIcon />
              </span>
            )}
          </div>

          <button>
            {loading ? <div className="loader"></div> : "Sign Up"}
          </button>

          <p>
            You dont have an account yet? <a href="/signup">Sign Up</a>
          </p>
        </form>

        <div className="txts">
          <h1 className="header first">Welcome back</h1>
          <h2 className="header second">It's good to see you again</h2>
          <p>
            Sign in to continue your conversations and reconnect with the people
            who matter.
          </p>
        </div>
      </div>
    </main>
  );
}

export default Signin;
