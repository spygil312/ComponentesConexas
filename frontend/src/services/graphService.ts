import type { Graph, SavedGraph } from "../interfaces/graph";

const API_URL = import.meta.env.DEV
    ? "http://localhost:3000/api/graphs"
    : "https://componentesconexas.onrender.com/api/graphs";

export async function getGraphs(): Promise<SavedGraph[]> {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("No se pudieron obtener los grafos.");
    }
    return response.json();
}

export async function createGraph(graph:Graph, name: string): 
    Promise<{message: string; id: number}> {

    const graphData = {
        name, 
        nodeCount: graph.nodeCount,
        graphType: graph.type,
        adjacencyMatrix: graph.adjacencyMatrix,
        positions: graph.positions
    };

    const response = await fetch(API_URL, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(graphData)
    });

    if (!response.ok) {
        throw new Error("No se pudo guardar el grafo.");
    }
    return response.json();
}

export async function getGraphById(id: number): Promise<SavedGraph> {
    const response = await fetch(`${API_URL}/${id}`);

    if (!response.ok) {
        throw new Error("No se pudo obtener el grafo.");
    }
    return response.json();
}

export async function deleteGraph(id: number): Promise<{message: string}> {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error("No se pudo eliminar el grafo.");
    }
    return response.json();
}