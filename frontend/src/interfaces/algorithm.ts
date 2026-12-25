import type { AdjacencyMatrix, NodeId } from "./graph";

export interface AlgorithmStep {
    title: string;
    description: string;
    matrix: AdjacencyMatrix;
    rows: NodeId[];
    columns: NodeId[];
    highlights: Record<string, string>;
    blocks: ComponentBlock[];
}

export interface ComponentBlock {
    start: number;
    end: number;
    color: string;
}

export interface Component {
    id: number;
    nodes: NodeId[];
    color: string;
}

export interface AlgorithmResult {
    steps: AlgorithmStep[];
    components: Component[];
    nodeColors: string[];
}