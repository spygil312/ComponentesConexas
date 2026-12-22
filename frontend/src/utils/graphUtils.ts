import type { NodeCount, AdjacencyMatrix, GraphPosition } from "../interfaces/graph";

function randomInt(min:number, max: number): number {
    return min + Math.floor(Math.random() * (max - min + 1));
}

export function createEmptyMatrix(n: NodeCount): AdjacencyMatrix {
    return Array.from({length: n}, () => Array(n).fill(0));
}

export function generateRandomGraph(n: NodeCount): {
    matrix: AdjacencyMatrix;
    connections: number;
} {
    const matrix = createEmptyMatrix(n);
    const totalConnections = randomInt(n, Math.floor(n * 1.5));
    let count = 0;

    while (count < totalConnections) {
        const i = randomInt(0, n - 1);
        const j = randomInt(0, n - 1);

        if (matrix[i][j] === 0) {
            matrix[i][j] = 1;
            count++;
        }
    }
    return {matrix, connections: totalConnections};
}

// Place nodes randomly while keeping them apart
export function generateRandomPositions(
    n: NodeCount, 
    canvasSize: number = 320, 
    margin: number = 46, 
    minDistance: number = 60): GraphPosition[] {
    
    const positions: GraphPosition[] = [];
    let attempts = 0;

    while (positions.length < n) {
        const x = margin + Math.random() * (canvasSize - 2 * margin);
        const y = margin + Math.random() * (canvasSize - 2 * margin);
        const minimum = attempts < 500 ? minDistance: attempts < 1500 ? minDistance * 0.6 : 34;
        
        const validPosition = positions.every(([px, py]) => {
            return Math.hypot(x - px, y - py) >= minimum;});
        
        if (validPosition) {
            positions.push([x, y]);
            attempts = 0;
        } else {
            attempts++;
        }
    }
    return positions;
}