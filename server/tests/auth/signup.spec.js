import "dotenv/config";
import request from "supertest";

import app from "../../src/app.js";

describe("POST /auth/signup", () => {
  const user = {
    firstname: "Jhon",
    lastname: "Doe",
    username: "jhondoe",
    email: "jhondoe@example.com",
    password: "123456ab",
  };

  test.each([null, undefined, "er", 4556])(
    "should return 400 if firstname is %p",
    async (firstname) => {
      const response = await request(app)
        .post("/auth/signup")
        .send({ ...user, firstname });

      expect(response.statusCode).toBe(400);
    },
  );

  test.each([null, undefined, "er", 4556])(
    "should return 400 status code if lastname is %p",
    async (lastname) => {
      const response = await request(app)
        .post("/auth/signup")
        .send({ ...user, lastname });

      expect(response.statusCode).toBe(400);
    },
  );

  test.each([null, undefined, "er", 4556])(
    "should return 400 status code if username is %p",
    async (username) => {
      const response = await request(app)
        .post("/auth/signup")
        .send({ ...user, username });

      expect(response.statusCode).toBe(400);
    },
  );

  test.each([null, undefined, "er", 4556, "dasdasda"])(
    "should return 400 status code if email is %p",
    async (email) => {
      const response = await request(app)
        .post("/auth/signup")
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
      .post("/auth/signup")
      .send({ ...user, password });

    expect(response.statusCode).toBe(400);
  });

  test("should return 201 status code", async () => {
    const response = await request(app).post("/auth/signup").send(user);

    expect(response.statusCode).toBe(201);
    expect(response.headers["access-token"]).toBeDefined();
    expect(
      response.headers["set-cookie"].some((cookie) =>
        cookie.startsWith("refreshToken="),
      ),
    ).toBe(true);
  });
});
