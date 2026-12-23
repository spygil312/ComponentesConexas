import db from "./connection.js";

const createTables = async () => {
    await db.query(`
        CREATE TABLE IF NOT EXISTS graphs (
            id SERIAL PRIMARY KEY,
            name TEXT NOT NULL,
            node_count INTEGER NOT NULL,
            graph_type TEXT NOT NULL CHECK (graph_type IN ('manual', 'aleatorio')),
            adjacency_matrix TEXT NOT NULL,
            positions TEXT,
            created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        );
    `);
    console.log("Tabla graphs creada correctamente."); 
};

export default createTables;