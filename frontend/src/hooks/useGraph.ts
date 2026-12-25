import { useEffect, useState } from "react";
import type { Graph, NodeCount, GraphType, GraphStage, AdjacencyMatrix,
     GraphPosition, SavedGraph } from "../interfaces/graph";

import type { AlgorithmResult } from "../interfaces/algorithm";
import { createEmptyMatrix, generateRandomGraph, generateRandomPositions } from "../utils/graphUtils";
import { calculateComponents } from "../utils/graphAlgorithm";
import { createGraph, getGraphById, getGraphs, deleteGraph } from "../services/graphService";
import { useAuth } from "../context/AuthContext";

function useGraph(){
    const { token, isAuthenticated } = useAuth();
    const [nodeCount, setNodeCount] = useState<NodeCount | null>(null);
    const [graphType, setGraphType] = useState<GraphType | null>(null);
    const [algorithmResult, setAlgorithmResult] = useState<AlgorithmResult | null>(null);
    const [currentStep, setCurrentStep] = useState(0);
    const [currentStage, setCurrentStage] = useState<GraphStage>("nodos");
    const [savedGraphs, setSavedGraphs] = useState<SavedGraph[]>([]);

    const [matrix, setMatrix] = useState<AdjacencyMatrix>(() => createEmptyMatrix(4));
    const [positions, setPositions] = useState<GraphPosition[]>(() => generateRandomPositions(4));

    useEffect(() => {
        if (!isAuthenticated || !token) {
            setSavedGraphs([]);
            return;
        }

        const authToken = token;

        async function loadSavedGraphs() {
            try {
                const graphs = await getGraphs(authToken);
                setSavedGraphs(graphs);
            } catch (error) {
                console.error("Error al cargar los grafos guardados:", error);
            }
        } loadSavedGraphs();
    }, [isAuthenticated, token]);

    function goToStage(stage: GraphStage) {
        setCurrentStage(stage);
    }

    function changeNodeCount(count: NodeCount) {
        setNodeCount(count);
        setMatrix(createEmptyMatrix(count));
        setPositions(generateRandomPositions(count));
        setAlgorithmResult(null);
        setCurrentStep(0);
        setCurrentStage("tipo");
    }

    function changeGraphType(type: GraphType) {
        setGraphType(type);
        setAlgorithmResult(null);
        setCurrentStep(0);
        
        if (type === "manual") {
            setCurrentStage("generar");
        } else if (type === "aleatorio") {
            generateGraph();
            setCurrentStage("matriz");
        }
    }

    function generateGraph() {
        if (nodeCount === null) return;

        const generated = generateRandomGraph(nodeCount);
        setMatrix(generated.matrix);
        setPositions(generateRandomPositions(nodeCount));
        setAlgorithmResult(null);
        setCurrentStep(0);
    }

    function clearGraph() {
        if (nodeCount === null) return;

        setMatrix(createEmptyMatrix(nodeCount));
        setAlgorithmResult(null);
        setCurrentStep(0);
    }

    function updateMatrix(updateMatrix: AdjacencyMatrix) {
        setMatrix(updateMatrix);
        setAlgorithmResult(null);
        setCurrentStep(0);
    }

    function updatePositions(newPositions: GraphPosition[]) {
        setPositions(newPositions);
    }

    function confirmGraph() {
        setCurrentStage("matriz");
    }

    async function saveGraph(name: string) {
        if (!token || !isAuthenticated || nodeCount === null || graphType === null) return;

        const graph: Graph = {
            nodeCount,
            type: graphType,
            adjacencyMatrix: matrix,
            positions
        };

        try {
            const response = await createGraph(graph, name, token);
            const savedGraph = await getGraphById(response.id, token);

            setSavedGraphs(currentGraphs => [
                ...currentGraphs, savedGraph
            ]);
            return savedGraph;
        } catch (error) {
            console.error("Error al guardar el grafo:", error);
            throw error;
        }
    }

    async function removeGraph(id: number) {
        if (!token || !isAuthenticated) return;

        try {
            await deleteGraph(id, token);

            setSavedGraphs(currentGraphs =>
                currentGraphs.filter(graph => graph.id !== id)
            );
        } catch (error) {
            console.error("Error al eliminar el grafo:", error);
            throw error;
        }
    }

    function loadGraph(savedGraph: SavedGraph) {
        setNodeCount(savedGraph.nodeCount);
        setGraphType(savedGraph.graphType);
        setMatrix(savedGraph.adjacencyMatrix);
        setPositions(savedGraph.positions ?? generateRandomPositions(savedGraph.nodeCount));
        setAlgorithmResult(null);
        setCurrentStep(0);
        setCurrentStage("matriz");
    }

    function executeAlgorithm() {
        const result = calculateComponents(matrix);
        setAlgorithmResult(result);
        setCurrentStep(0);
        setCurrentStage("conexas");
    }

    function nextStep() {
        if (algorithmResult && currentStep < algorithmResult.steps.length - 1) {
            setCurrentStep(currentStep + 1);
        } else if (algorithmResult && currentStep === algorithmResult.steps.length - 1) {
            setCurrentStage("resultado");
        }
    }

    function previousStep() {
        if(currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    }

    return { 
        nodeCount, graphType, matrix, positions, changeNodeCount,changeGraphType, 
        generateGraph, clearGraph, updateMatrix, algorithmResult, executeAlgorithm,
        setAlgorithmResult, currentStep, nextStep, previousStep, currentStage,
        goToStage, confirmGraph, savedGraphs, saveGraph, removeGraph, loadGraph, updatePositions
    };
}

export default useGraph;