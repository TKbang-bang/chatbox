import "dotenv/config";
import request from "supertest";

import app from "../../src/app.js";
import { signinHelper } from "../helpers/signin.helper.js";

let accessToken;
let refreshToken;

beforeAll(async () => {
  const tokens = await signinHelper();

  accessToken = tokens.accessToken;
  refreshToken = tokens.refreshToken;
});

describe("POST /activities/:type/request", () => {
  test.each([null, undefined, "er", 4556, "dasdasda", "users"])(
    "should return 400 status code if type is %p",
    async (type) => {
      const response = await request(app)
        .post(`/activities/${type}/request`)
        .send({ id: "dhdhdhdhdh" })
        .set("Authorization", `Bearer ${accessToken}`)
        .set("Cookie", refreshToken);

      expect(response.statusCode).toBe(400);
    },
  );

  test.each([null, undefined, "er", 4556, "dasdasda", "id"])(
    "should return 400 status code if id is %p",
    async (id) => {
      const response = await request(app)
        .post(`/activities/user/request`)
        .send({ id })
        .set("Authorization", `Bearer ${accessToken}`)
        .set("Cookie", refreshToken);

      expect(response.statusCode).toBe(400);
    },
  );

  //   test("should return 204 status code", async () => {
  //     const response = await request(app)
  //       .post(`/activities/user/request`)
  //       .send({ id: "de2373d0-b93a-41c1-901f-c874e39f7220" })
  //       .set("Authorization", `Bearer ${accessToken}`)
  //       .set("Cookie", refreshToken);
  //   });
});

describe("DELETE /activities/:type/request/:id", () => {
  test.each([null, undefined, "er", 4556, "dasdasda", "users"])(
    "should return 400 status code if type is %p",
    async (type) => {
      const response = await request(app)
        .delete(`/activities/${type}/request/dasdasd`)
        .send()
        .set("Authorization", `Bearer ${accessToken}`)
        .set("Cookie", refreshToken);

      expect(response.statusCode).toBe(400);
    },
  );

  test.each([null, undefined, "er", 4556, "dasdasda", "id"])(
    "should return 400 status code if id is %p",
    async (id) => {
      const response = await request(app)
        .delete(`/activities/user/request/${id}`)
        .send()
        .set("Authorization", `Bearer ${accessToken}`)
        .set("Cookie", refreshToken);

      expect(response.statusCode).toBe(400);
    },
  );

  //   test("should return 204 status code", async () => {
  //     const response = await request(app)
  //       .delete(`/activities/user/request/de2373d0-b93a-41c1-901f-c874e39f7220`)
  //       .send()
  //       .set("Authorization", `Bearer ${accessToken}`)
  //       .set("Cookie", refreshToken);
  //   });
});

describe("GET /activities/requests", () => {
  test.each([null, undefined, "er", 4556, "dasdasda", "id"])(
    "should return 400 status code if type is %p",
    async (type) => {
      const response = await request(app)
        .get(`/activities/requests?t=${type}`)
        .send()
        .set("Authorization", `Bearer ${accessToken}`)
        .set("Cookie", refreshToken);

      expect(response.statusCode).toBe(400);
    },
  );

  test.each([4, "4", 51, 10.5])(
    "should return 400 status code if limit is %p",
    async (limit) => {
      const response = await request(app)
        .get(`/activities/requests?t=users&limit=${limit}`)
        .send()
        .set("Authorization", `Bearer ${accessToken}`)
        .set("Cookie", refreshToken);

      expect(response.statusCode).toBe(400);
    },
  );

  test.each(["page", "", 3.5])(
    "should return 400 status code if page is %p",
    async (page) => {
      const response = await request(app)
        .get(`/activities/requests?t=users&limit=5&page=${page}`)
        .send()
        .set("Authorization", `Bearer ${accessToken}`)
        .set("Cookie", refreshToken);

      expect(response.statusCode).toBe(400);
    },
  );
});
