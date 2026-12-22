export type NodeCount = 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
export type GraphType = "manual" | "aleatorio";
export type GraphStage = "nodos" | "tipo" | "generar" | "matriz" | "conexas" | "resultado";

export type NodeId = number;
export type AdjacencyMatrix = number[][];
export type GraphPosition = [x: number, y: number]

// Information required to represent the graph
export interface Graph {
    nodeCount: NodeCount;
    type: GraphType;
    adjacencyMatrix: AdjacencyMatrix;
    positions: GraphPosition[] | null;
}

export interface SavedGraph {
    id: number;
    name: string;
    nodeCount: NodeCount;
    graphType: GraphType;
    adjacencyMatrix: AdjacencyMatrix;
    positions: GraphPosition[] | null;
    createdAt: string;
}

export interface GraphState {
    nodeCount: NodeCount | null;
    type: GraphType | null;
    adjacencyMatrix: AdjacencyMatrix | null;
    positions: GraphPosition[] | null;
}