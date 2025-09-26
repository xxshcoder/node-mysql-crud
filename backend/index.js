import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import router from "./routes.js";
import dotenv from "dotenv";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());
app.use("/api", router);

app.get("/", (req, res) => res.json({ status: "ok" }));

app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));
