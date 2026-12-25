import type { Request, Response } from "express";
import type { GraphData } from "../interfaces/graph.js";
import { createGraph, getGraphs, getGraphById, deleteGraph } from "../services/graphService.js";

// Check the graph data
function isValidGraph(data: unknown): data is GraphData {
    if (typeof data !== "object" || data === null) return false;

    const graph = data as Record<string, unknown>;

    return (
        typeof graph.name === "string" && graph.name.trim().length > 0 &&
        typeof graph.nodeCount === "number" && Number.isInteger(graph.nodeCount) &&
        graph.nodeCount >= 1 && (graph.graphType === "manual" || graph.graphType === "aleatorio") &&
        Array.isArray(graph.adjacencyMatrix) && (graph.positions === null || Array.isArray(graph.positions))
    );
}

export async function createGraphController(req: Request, res: Response) {
    if (!isValidGraph(req.body)) {
        return res.status(400).json({ message: "Los datos del grafo no son válidos." });
    }

    try {
        const graphId = await createGraph(req.body, req.userId!);

        return res.status(201).json({
            message: "Grafo guardado correctamente.",
            id: graphId
        });
    } catch (error) {
        console.error("Error al guardar el grafo:", error);
        return res.status(500).json({ message: "Error al guardar el grafo." });
    }
}

export async function getGraphsController(req: Request, res: Response) {
    try {
        const graphs = await getGraphs(req.userId!);
        return res.json(graphs);
    } catch (error) {
        console.error("Error al obtener los grafos:", error);
        return res.status(500).json({ message: "Error al obtener los grafos." });
    }
}

export async function getGraphByIdController(req: Request, res: Response) {
    const graphId = Number(req.params.id);

    if (!Number.isInteger(graphId) || graphId <= 0) {
        return res.status(400).json({ message: "El ID del grafo no es válido." });
    }

    try {
        const graph = await getGraphById(graphId, req.userId!);

        if (!graph) {
            return res.status(404).json({ message: "Grafo no encontrado." });
        }

        return res.json(graph);
    } catch (error) {
        console.error("Error al obtener el grafo:", error);
        return res.status(500).json({ message: "Error al obtener el grafo." });
    }
}

export async function deleteGraphController(req: Request, res: Response) {
    const graphId = Number(req.params.id);

    if (!Number.isInteger(graphId) || graphId <= 0) {
        return res.status(400).json({ message: "El ID del grafo no es válido." });
    }

    try {
        const deleted = await deleteGraph(graphId, req.userId!);

        if (!deleted) {
            return res.status(404).json({ message: "Grafo no encontrado." });
        }

        return res.json({ message: "Grafo eliminado correctamente." });
    } catch (error) {
        console.error("Error al eliminar el grafo:", error);
        return res.status(500).json({ message: "Error al eliminar el grafo." });
    }
}