import axios from "axios";

import { setAccessToken } from "./tokens.service.js";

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
      message: response.data.message ?? "Unexpected error",
    };
  }

  // setting access token
  setAccessToken(response.headers["access-token"]);

  return {
    success: true,
    message: response.data.message,
  };
};
