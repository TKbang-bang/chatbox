import axios from "axios";

import { getAccessToken, setAccessToken } from "./tokens.service.js";

export const signupService = async (
  firstname,
  lastname,
  username,
  email,
  password,
) => {
  const response = await axios.post("/auth/signup", {
    firstname,
    lastname,
    username,
    email,
    password,
  });

  if (response.status != 201) {
    return {
      success: false,
      message: response.data.error.message ?? "Unexpected error",
    };
  }

  // setting access token
  setAccessToken(response.headers["access-token"]);

  return {
    success: true,
    message: response.data.message,
  };
};

export const signinService = async (email, password) => {
  const response = await axios.post("/auth/signin", { email, password });
  if (response.status != 201)
    return {
      success: false,
      message: response.data.error.message ?? "Unexpected Error",
    };

  // setting access token
  setAccessToken(response.headers["access-token"]);

  return {
    success: true,
    message: response.data.message,
  };
};

export const verifySession = async () => {
  const accessToken = getAccessToken();

  const response = await axios.get("/auth/is_logged", {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (response.status != 204)
    return {
      success: false,
      message: response.data.error.message,
    };

  if (response.headers["access-token"]) {
    setAccessToken(response.headers["access-token"]);
  }

  return { success: true };
};
