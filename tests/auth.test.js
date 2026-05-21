const request = require("supertest");

const app = require("../src/app");

describe("Auth API", () => {

    test("GET / should return success", async () => {

        const response = await request(app)
        .get("/");

        expect(response.statusCode).toBe(200);

    });

});