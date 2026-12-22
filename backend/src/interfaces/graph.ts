export type GraphType = "manual" | "aleatorio";
export type AdjacencyMatrix = number[][];
export type GraphPosition = [number, number];

export interface GraphData {
    name: string;
    nodeCount: number;
    graphType: GraphType;
    adjacencyMatrix: AdjacencyMatrix;
    positions: GraphPosition[] | null;
}