import "dotenv/config";
import express from "express";
import { connectDB } from "./config/db.js";
import router from "./routes/router.js";
import { graphqlHTTP } from "express-graphql";
import { schema } from "./graphql/schema.js";
import { resolvers } from "./graphql/resolvers.js";

const app = express();
const port = process.env.PORT;

app.use(express.json())
app.use('/graphql', graphqlHTTP((req) => ({
    schema: schema,
    rootValue: resolvers,
    graphiql: true,
    context: { req }
})));
app.use('/', router) 

connectDB().then(() => {
    app.listen(port, () => {
        console.log(`Server running on Port ${port}`);
    });
});