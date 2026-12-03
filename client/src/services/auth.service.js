import axios from "axios";

import {
  getAccessToken,
  removeAccessToken,
  setAccessToken,
} from "./tokens.service.js";
import api from "./api.service.js";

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
export const logoutService_ = async () => {
  try {
    const response = await api.get("/auth/logout");
    if (response.status != 204) throw new Error(response?.data?.error?.message);

    setAccessToken(null);
    removeAccessToken();

    return { success: true };
  } catch (error) {
    return {
      success: false,
      message: error?.response?.data?.error?.message || "Unexpected error",
    };
  }
};
