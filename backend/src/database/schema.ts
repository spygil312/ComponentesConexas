import db from "./connection.js";

db.exec(`
    CREATE TABLE IF NOT EXISTS graphs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        node_count INTEGER NOT NULL,
        graph_type TEXT NOT NULL CHECK (graph_type IN ('manual', 'aleatorio')),
        adjacency_matrix TEXT NOT NULL,
        positions TEXT,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
`);

console.log("Tabla graphs creada correctamente.");