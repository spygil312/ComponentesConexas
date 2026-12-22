import type { Request, Response } from "express";
import type { GraphData } from "../interfaces/graph.js";

import { createGraph, getGraphs, getGraphById, deleteGraph } from "../services/graphService.js";

// Validate graph dimensions, matrix values, and optional positions.
function isValidGraph(data: unknown): data is GraphData {
    if (typeof data !== "object" || data === null) {
        return false;
    }

    const graph = data as Record<string, unknown>;

    if (typeof graph.name !== "string" || graph.name.trim() === "") {
        return false;
    }

    if (typeof graph.nodeCount !== "number" || !Number.isInteger(graph.nodeCount) ||
        graph.nodeCount < 4 || graph.nodeCount > 12) {
        return false;
    }

    if (graph.graphType !== "manual" && graph.graphType !== "aleatorio") {
        return false;
    }

    if ( !Array.isArray(graph.adjacencyMatrix) || 
        graph.adjacencyMatrix.length !== graph.nodeCount) {
        return false;
    }

    for (const row of graph.adjacencyMatrix) {
        if (!Array.isArray(row) || row.length !== graph.nodeCount ||
            !row.every(value => value === 0 || value === 1)) {
            return false;
        }
    }

    if (graph.positions !== null) {
        if (!Array.isArray(graph.positions) || graph.positions.length !== graph.nodeCount) {
            return false;
        }

        for (const position of graph.positions) {
            if (!Array.isArray(position) || position.length !== 2 ||
                !position.every(value =>
                    typeof value === "number" && Number.isFinite(value))) {
                return false;
            }
        }
    }

    return true;
}

export function createGraphController(req: Request, res: Response) {
    try {
        if (!isValidGraph(req.body)) {
            res.status(400).json({message: "Los datos del grafo no son válidos."});
            return;
        }
        const graphId = createGraph(req.body);

        res.status(201).json({
            message: "Grafo guardado correctamente.",
            id: graphId
        });
    } catch (error) {
        console.error("Error al guardar el grafo:", error);
        res.status(500).json({message: "Error al guardar el grafo."});
    }
}

export function getGraphsController(_req: Request, res: Response) {
    try {
        const graphs = getGraphs();
        res.status(200).json(graphs);
    } catch (error) {
        console.error("Error al obtener los grafos:", error);
        res.status(500).json({message: "Error al obtener los grafos."});
    }
}

export function getGraphByIdController(req: Request, res: Response) {
    try {
        const graphId = Number(req.params.id);

        if (!Number.isInteger(graphId) || graphId <= 0) {
            res.status(400).json({message: "El ID del grafo no es válido."});
            return;
        }

        const graph = getGraphById(graphId);

        if (!graph) {
            res.status(404).json({message: "No se encontró el grafo solicitado."});
            return;
        }

        res.status(200).json(graph);
    } catch (error) {
        console.error("Error al obtener el grafo:", error);
        res.status(500).json({message: "Error al obtener el grafo."});
    }
}

export function deleteGraphController(req: Request, res: Response) {
    try {
        const graphId = Number(req.params.id);

        if (!Number.isInteger(graphId) || graphId <= 0) {
            res.status(400).json({message: "El ID del grafo no es válido."});
            return;
        }

        const deleted = deleteGraph(graphId);

        if (!deleted) {
            res.status(404).json({message: "No se encontró el grafo solicitado."});
            return;
        }

        res.status(200).json({message: "Grafo eliminado correctamente."});
    } catch (error) {
        console.error("Error al eliminar el grafo:", error);
        res.status(500).json({message: "Error al eliminar el grafo."});
    }
}