const request = require("supertest");
const app = require("../src/app");

// supertest allows us to test our Express app without starting the server if we don't use supertest package we would need to start the server before running tests and close it after tests are done

describe("GET /", () => {
  it("should respond with 'Hello, World!'", async () => {
    const response = await request(app).get("/");
    expect(response.status).toBe(200);
    expect(response.text).toBe("Hello, World!");
  });
});

describe("POST /api/auth/register", () => {
  it("should register a new user and respond with success message", async () => {
    const newUser = {
      username: "testuser",
      email: "testuser@example.com",
      password: "password123",
    };

    const response = await request(app)
      .post("/api/auth/register")
      .send(newUser);

    expect(response.status).toBe(201);
    expect(response.body).toEqual({
      message: "User registered successfully",
      user: { username: "testuser", email: "testuser@example.com" },
    });
  });
});
