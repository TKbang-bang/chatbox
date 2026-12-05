import "dotenv/config";
import request from "supertest";

import app from "../../src/app.js";

export const signinHelper = async () => {
  try {
    const response = await request(app).post("/auth/signin").send({
      email: "alex.morgan@example.com",
      password: "123456ab",
    });

    if (response.status !== 201) {
      throw new Error(
        `Signin failed: ${response.status} - ${JSON.stringify(response.body)}`,
      );
    }

    const accessToken = response.headers["access-token"];
    const refreshToken = response.headers["set-cookie"]
      .filter((ck) => ck.startsWith("refreshToken="))[0]
      .split(";")[0];

    return { accessToken, refreshToken };
  } catch (error) {
    throw new Error(error);
  }
};
