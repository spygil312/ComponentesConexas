import db from "../database/connection.js";
import type { GraphData } from "../interfaces/graph.js";

export function createGraph(graph: GraphData): number {
    const statement = db.prepare(`
        INSERT INTO graphs (
            name, node_count, graph_type, adjacency_matrix, positions
        ) VALUES (?, ?, ?, ?, ?)
    `);

    const result = statement.run(
        graph.name, graph.nodeCount, graph.graphType, JSON.stringify(graph.adjacencyMatrix),
        graph.positions === null ? null : JSON.stringify(graph.positions)
    );

    return Number(result.lastInsertRowid);
}

export function getGraphs() {
    const statement = db.prepare(`
        SELECT id, name, node_count AS nodeCount, graph_type AS graphType,
            adjacency_matrix AS adjacencyMatrix, positions, created_at AS createdAt
        FROM graphs
        ORDER BY id DESC
    `);

    const graphs = statement.all() as {
        id: number;
        name: string;
        nodeCount: number;
        graphType: string;
        adjacencyMatrix: string;
        positions: string | null;
        createdAt: string;
    }[];

    return graphs.map(graph => ({
        ...graph, adjacencyMatrix: JSON.parse(graph.adjacencyMatrix),
        positions: graph.positions === null ? null : JSON.parse(graph.positions)
    }));
}

export function getGraphById(id: number) {
    const statement = db.prepare(`
        SELECT id, name, node_count AS nodeCount, graph_type AS graphType,
            adjacency_matrix AS adjacencyMatrix, positions, created_at AS createdAt
        FROM graphs
        WHERE id = ?
    `);

    const graph = statement.get(id) as {
        id: number;
        name: string;
        nodeCount: number;
        graphType: string;
        adjacencyMatrix: string;
        positions: string | null;
        createdAt: string;
    } | undefined;

    if (!graph) return null;

    return {
        ...graph, adjacencyMatrix: JSON.parse(graph.adjacencyMatrix),
        positions: graph.positions === null ? null : JSON.parse(graph.positions)
    };
}

export function deleteGraph(id: number): boolean {
    const statement = db.prepare(`
        DELETE FROM graphs
        WHERE id = ?
    `);
    
    const result = statement.run(id);

    return result.changes > 0;
}