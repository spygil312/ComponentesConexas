import type { AdjacencyMatrix, NodeId } from "./graph";

// Steps to display
export interface AlgorithmStep {
    title: string;
    description: string;
    matrix: AdjacencyMatrix;
    rows: NodeId[];
    columns: NodeId[];
    highlights: Record<string, string>;
    blocks: ComponentBlock[];
}

// Block within the array (component)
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