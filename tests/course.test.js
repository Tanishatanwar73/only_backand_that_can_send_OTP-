const request = require("supertest");

const app = require("../src/app");

describe("Course API", () => {

    test("GET /api/courses", async () => {

        const response = await request(app)
        .get("/api/courses");

        expect(response.statusCode).toBe(200);

    });

});