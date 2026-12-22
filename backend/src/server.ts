import express from "express";
import cors from "cors";
import db from "./database/connection.js";
import "./database/schema.js";
import graphRoutes from "./routes/graphRoutes.js";

const app = express();
const PORT = 3000;

app.use(cors({
    origin: "http://localhost:5173"
}));

console.log("Conexión con SQLite establecida:", db.open);
app.use(express.json());

app.use("/api/graphs", graphRoutes);
app.get("/", (_req, res) => {
    res.json({
        message: "Servidor funcionando correctamente."
    });
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});