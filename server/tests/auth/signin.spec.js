import "dotenv/config";
import request from "supertest";

import app from "../../src/app.js";

describe("POST /auth/signin", () => {
  const user = {
    email: "jhondoe@example.com",
    password: "123456ab",
  };

  test.each([null, undefined, "er", 4556, "dasdasda"])(
    "should return 400 status code if email is %p",
    async (email) => {
      const response = await request(app)
        .post("/auth/signin")
        .send({ ...user, email });

      expect(response.statusCode).toBe(400);
    },
  );

  test.each([
    null,
    undefined,
    "er",
    4556,
    "dasdada",
    "123456abababababababababababababababab",
  ])("should return 400 status code if password is %p", async (password) => {
    const response = await request(app)
      .post("/auth/signin")
      .send({ ...user, password });

    expect(response.statusCode).toBe(400);
  });

  test("should return 201 status code", async () => {
    const response = await request(app).post("/auth/signin").send(user);

    expect(response.statusCode).toBe(201);
    expect(response.headers["access-token"]).toBeDefined();
    expect(
      response.headers["set-cookie"].some((cookie) =>
        cookie.startsWith("refreshToken="),
      ),
    ).toBe(true);
  });
});
