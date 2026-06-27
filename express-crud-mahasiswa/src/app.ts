import express from "express";
import cors from "cors";
import mahasiswaRoutes from "./routes/mahasiswa.route";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/mahasiswa", mahasiswaRoutes);

app.get("/", (req, res) => {
  res.send("Backend Express CRUD Mahasiswa Berjalan!");
});

export default app;