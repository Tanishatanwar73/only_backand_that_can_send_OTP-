const request = require("supertest");

const app = require("../src/app");

describe("Assignment API", () => {

    test("GET /api/assignments", async () => {

        const response = await request(app)
        .get("/api/assignments");

        expect(response.statusCode).toBe(401);

    });

});