import express from "express";
import cors from "cors";
import db from "./database/connection.js";
import createTables from "./database/schema.js";
import graphRoutes from "./routes/graphRoutes.js";
import authRoutes from "./routes/authRoutes.js"

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(cors({
    origin: [
        "http://localhost:5173", 
        "https://spygil312.github.io"
    ]
}));

app.use(express.json());
app.use("/api/graphs", graphRoutes);
app.use("/api/auth", authRoutes);

app.get("/", (_req, res) => {
    res.json({
        message: "Servidor funcionando correctamente."
    });
});

const startServer = async () => {
    try {
        await createTables();

        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Servidor ejecutándose en el puerto ${PORT}`);
        });
    } catch (error) {
        console.error("Error al iniciar el servidor:", error);
        await db.end();
        process.exit(1);
    }
};
startServer();