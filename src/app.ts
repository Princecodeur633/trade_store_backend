import express, { Application, Request, Response } from "express";
import cors from "cors";
import { ApolloServer } from "apollo-server-express";
import typeDefs from "./schemas/index";    
import resolvers from "./resolvers/index"; 

const app: Application = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Health check REST
app.get("/health", (req: Request, res: Response) => {
  res.json({ status: "API running ✅" });
});

// Apollo GraphQL Server
async function startApollo() {
  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  await server.start();
 server.applyMiddleware({ app: app as any, path: "/graphql" });
  console.log("🚀 GraphQL ready at /graphql");
}
startApollo();

export default app;
