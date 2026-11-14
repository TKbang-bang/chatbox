import React, { useEffect, useState } from "react";
import { toast } from "sonner";

import { VisibilityIcon, VisibilityOfIcon } from "../../svg/icons";
import "../../styles/views/signup.css";
import { signupService, verifySession } from "../../services/auth.service";

function Signup() {
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConformPasswordVisible] =
    useState(false);

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    if (
      !firstname ||
      !lastname ||
      !username ||
      !email ||
      !password ||
      !confirmPassword
    )
      return toast.error("All fields are required");
    if (password != confirmPassword) return toast.error("Passwords dont match");

    setLoading(true);

    try {
      const res = await signupService(
        firstname,
        lastname,
        username,
        email,
        password,
      );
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
        <div className="txts">
          <h1 className="header first">Join the conversation</h1>
          <h2 className="header second">Your conversations start here</h2>
          <p>
            Create your account and discover a simpler way to connect,
            communicate and share with others.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <h1 className="header first">Sign Up</h1>

          <div className="name_container">
            <input
              type="text"
              placeholder="First Name"
              value={firstname}
              onChange={(e) => setFirstname(e.target.value)}
            />
            <input
              type="text"
              placeholder="Last Name"
              value={lastname}
              onChange={(e) => setLastname(e.target.value)}
            />
          </div>

          <input
            type="text"
            placeholder="Unique username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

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

          <div className="password_container">
            <input
              type={isConfirmPasswordVisible ? "text" : "password"}
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            {isConfirmPasswordVisible ? (
              <span
                onClick={() =>
                  setIsConformPasswordVisible(!isConfirmPasswordVisible)
                }
              >
                <VisibilityIcon />
              </span>
            ) : (
              <span
                onClick={() =>
                  setIsConformPasswordVisible(!isConfirmPasswordVisible)
                }
              >
                <VisibilityOfIcon />
              </span>
            )}
          </div>

          <button>
            {loading ? <div className="loader"></div> : "Sign Up"}
          </button>

          <p>
            Do you already have an account? <a href="/signin">Sign In</a>
          </p>
        </form>
      </div>
    </main>
  );
}

export default Signup;
