# GraphQL Challenge

A minimal GraphQL API built with Apollo Server and TypeScript, with a full automated test suite.

## Stack

- **Runtime:** Node.js 18+
- **Language:** TypeScript
- **GraphQL server:** Apollo Server 3
- **Testing:** Jest + ts-jest
- **Formatter/Linter:** Biome
- **Containerization:** Docker (multi-stage build)

## Schema

```graphql
type User {
  id: ID!
  name: String!
  email: String!
  age: Int
}

type Query {
  getUser(id: ID!): User
  listUsers(limit: Int): [User!]!
}
```

## Getting started

```bash
npm install
npm run dev     # start dev server on http://localhost:4000
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start server with ts-node |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run compiled server |
| `npm test` | Run test suite |
| `npm run format` | Format files with Biome |
| `npm run lint` | Lint files with Biome |
| `npm run check` | Format + lint + fix with Biome |

## Tests

The test suite covers:

- **Valid queries** — `getUser` by ID, `listUsers` with and without `limit`
- **Error handling** — non-existent user returns `null`, invalid field returns GraphQL error, invalid query returns error
- **Performance** — queries resolve within 100ms
- **Security** — querying a non-existent field returns a validation error

```bash
npm test
```

## Docker

```bash
# Build
docker build -t graphql-challenge .

# Run
docker run -p 4000:4000 graphql-challenge
```
