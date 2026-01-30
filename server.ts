import express from "express";
import indexRoutes from "./routes/index.routes";

const app = express()
const PORT: number = 8080;

app.use(express.json());

app.use("/", indexRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
