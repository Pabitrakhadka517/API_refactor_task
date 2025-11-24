import express from "express";
import userRoutes from "./routes/user.routes";
import bodyParser from "body-parser";

const app = express();
app.use(bodyParser.json());

app.use("/api/users", userRoutes);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
