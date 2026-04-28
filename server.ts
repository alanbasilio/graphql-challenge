import { gql, ApolloServer } from "apollo-server";

interface User {
  id: string;
  name: string;
  email: string;
  age?: number;
}

const users: User[] = [
  { id: "1", name: "John Dee", email: "john@example.com", age: 25 },
  { id: "2", name: "Ana Ava", email: "ana@example.com", age: 30 },
  { id: "3", name: "Marduk Possom", email: "marduk@example.com", age: 35 },
];

const typeDefs = gql`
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
`;

const resolvers = {
  Query: {
    getUser: (_: unknown, { id }: { id: string }) =>
      users.find((user) => user.id === id) ?? null,
    listUsers: (_: unknown, { limit }: { limit?: number }) =>
      limit ? users.slice(0, limit) : users,
  },
};

export const server = new ApolloServer({ typeDefs, resolvers });

if (require.main === module) {
  server.listen({ port: 4000 }).then(({ url }) => {
    console.log(`Server ready at ${url}`);
  });
}
