import db from "./connection.js";

const createTables = async () => {
    await db.query(`
        CREATE TABLE IF NOT EXISTS users (
            id SERIAL PRIMARY KEY,
            username VARCHAR(50) NOT NULL UNIQUE,
            email VARCHAR(255) NOT NULL UNIQUE,
            password TEXT NOT NULL,
            created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
        );
    `);
    
    // Add user_id to existing graphs, or create the table on first startup
    await db.query(`
        ALTER TABLE graphs
        ADD COLUMN IF NOT EXISTS user_id INTEGER
        REFERENCES users(id) ON DELETE CASCADE;
    `).catch(async (error) => {
        if (error.code !== "42P01") {
            throw error;
        }

        await db.query(`
            CREATE TABLE IF NOT EXISTS graphs (
                id SERIAL PRIMARY KEY,
                name TEXT NOT NULL,
                node_count INTEGER NOT NULL,
                graph_type TEXT NOT NULL CHECK (graph_type IN ('manual', 'aleatorio')),
                adjacency_matrix TEXT NOT NULL,
                positions TEXT,
                user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
                created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
            );
        `); 
    });
    console.log("Tablas users y graphs creadas correctamente."); 
};

export default createTables;