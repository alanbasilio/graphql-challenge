import { server } from "./server";
import { performance } from "perf_hooks";

let url: string;

beforeAll(async () => {
  const { url: serverUrl } = await server.listen({ port: 0 });
  url = serverUrl;
});

afterAll(async () => {
  await server.stop();
});

async function gql(query: string) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query }),
  });
  return res.json() as Promise<{ data?: Record<string, unknown>; errors?: { message: string }[] }>;
}

describe("GraphQL API — valid queries", () => {
  it("returns a user by ID", async () => {
    const res = await gql(`{ getUser(id: "1") { id name email age } }`);
    expect(res.errors).toBeUndefined();
    expect(res.data?.getUser).toMatchObject({
      id: "1",
      name: "John Dee",
      email: "john@example.com",
      age: 25,
    });
  });

  it("returns null for a non-existent user", async () => {
    const res = await gql(`{ getUser(id: "999") { id name } }`);
    expect(res.errors).toBeUndefined();
    expect(res.data?.getUser).toBeNull();
  });

  it("lists all users when no limit is provided", async () => {
    const res = await gql(`{ listUsers { id name email } }`);
    expect(res.errors).toBeUndefined();
    expect(Array.isArray(res.data?.listUsers)).toBe(true);
    expect((res.data?.listUsers as unknown[]).length).toBe(3);
  });

  it("respects the limit argument in listUsers", async () => {
    const res = await gql(`{ listUsers(limit: 2) { id name } }`);
    expect(res.errors).toBeUndefined();
    expect((res.data?.listUsers as unknown[]).length).toBe(2);
  });
});

describe("GraphQL API — error handling", () => {
  it("returns an error when querying a non-existent field (security test)", async () => {
    const res = await gql(`{ getUser(id: "1") { id nonExistentField } }`);
    expect(res.errors).toBeDefined();
    expect(res.errors!.length).toBeGreaterThan(0);
  });

  it("returns an error for a completely invalid query", async () => {
    const res = await gql(`{ invalidQuery }`);
    expect(res.errors).toBeDefined();
    expect(res.errors!.length).toBeGreaterThan(0);
  });
});

describe("GraphQL API — performance", () => {
  it("resolves getUser within 100ms", async () => {
    const start = performance.now();
    await gql(`{ getUser(id: "1") { id name email age } }`);
    const elapsed = performance.now() - start;
    expect(elapsed).toBeLessThan(100);
  });

  it("resolves listUsers within 100ms", async () => {
    const start = performance.now();
    await gql(`{ listUsers { id name email age } }`);
    const elapsed = performance.now() - start;
    expect(elapsed).toBeLessThan(100);
  });
});
