import express from "express";
import bodyParser from "body-parser";
import fs from "node:fs";
import apiRoutes from "./routes/api.js";
import "dotenv/config";
import { errorHandler } from "./middleware/errorMiddleware.js";
import webRouter from "./routes/web.js";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";

const app = express();
const port = process.env.PORT || 3000;
// const data = fs.readFileSync("./data/users.json", "utf8");
// const users = JSON.parse(data);
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));


app.use("/", webRouter);
app.use("/api", apiRoutes);

app.use(errorHandler);
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
