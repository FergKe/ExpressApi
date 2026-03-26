import "dotenv/config";
import express from "express";
import { connectDB } from "./config/db.js";
import router from "./routes/router.js";

const app = express();
const port = process.env.PORT;

app.use(express.json())
app.use('/', router) 

connectDB().then(() => {
    app.listen(port, () => {
        console.log(`Server running on Port ${port}`);
    });
});