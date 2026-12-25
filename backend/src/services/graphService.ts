import db from "../database/connection.js";
import type { GraphData } from "../interfaces/graph.js";

export async function createGraph(graph: GraphData, userId: number): Promise<number> {
    const result = await db.query(`
        INSERT INTO graphs (name, node_count, graph_type, adjacency_matrix, positions, user_id) 
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING id`,

        [graph.name, graph.nodeCount, graph.graphType, JSON.stringify(graph.adjacencyMatrix),
            graph.positions === null ? null : JSON.stringify(graph.positions), userId]
    );
    return result.rows[0].id;
}

export async function getGraphs(userId: number) {
    const result = await db.query(`
        SELECT id, name, node_count AS "nodeCount", graph_type AS "graphType",
            adjacency_matrix AS "adjacencyMatrix", positions, created_at::text AS "createdAt"
        FROM graphs
        WHERE user_id = $1
        ORDER BY id DESC`, [userId]
    );
    
    return result.rows.map(graph => ({
        ...graph, adjacencyMatrix: JSON.parse(graph.adjacencyMatrix),
        positions: graph.positions === null ? null : JSON.parse(graph.positions)
    }));
}

export async function getGraphById(id: number, userId: number) {
    const result = await db.query(`
        SELECT id, name, node_count AS "nodeCount", graph_type AS "graphType",
            adjacency_matrix AS "adjacencyMatrix", positions, created_at::text AS "createdAt"
        FROM graphs
        WHERE id = $1 AND user_id = $2`, [id, userId]
    );

    const graph = result.rows[0];
    if (!graph) return null;

    return {
        ...graph, adjacencyMatrix: JSON.parse(graph.adjacencyMatrix),
        positions: graph.positions === null ? null : JSON.parse(graph.positions)
    };
}

export async function deleteGraph(id: number, userId: number): Promise<boolean> {
    const result = await db.query(`
        DELETE FROM graphs
        WHERE id = $1 AND user_id = $2`, [id, userId]
    );
    return (result.rowCount ?? 0) > 0;
}