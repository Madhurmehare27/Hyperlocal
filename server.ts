import express from "express";
import dotenv from "dotenv";
import path from "path";
import apiRouter from "./server/routes";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "15mb" }));
app.use(express.urlencoded({ extended: true, limit: "15mb" }));

app.use("/api", apiRouter);

const distPath = path.join(process.cwd(), "dist");

app.use(express.static(distPath));

app.get("*", (_, res) => {
  res.sendFile(path.join(distPath, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});