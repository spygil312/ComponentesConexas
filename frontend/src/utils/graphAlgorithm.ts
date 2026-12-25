import type { AdjacencyMatrix, NodeId } from "../interfaces/graph";
import type { AlgorithmResult, AlgorithmStep, Component, ComponentBlock } from "../interfaces/algorithm";

const COLORS: string[] = [
    "#9b6bff",
    "#4da3ff",
    "#33c98f",
    "#ff8f6b",
    "#ff6fa0",
    "#f5b942",
    "#2cc4d6",
    "#b565e0",
    "#8bc34a",
    "#e05252",
    "#5c6bc0",
    "#8d6e63"
];

function countOnes(row: number[]): number {
    return row.reduce((total, value) => total + value, 0);
}

export function calculateComponents(adjacencyMatrix: AdjacencyMatrix): AlgorithmResult {
    const n = adjacencyMatrix.length;
    const ids: NodeId[] = Array.from({length: n}, (_, index) => index);
    const steps: AlgorithmStep[] = [];

    // Add reflexivity to each node
    const diagonalMatrix = adjacencyMatrix.map(row => [...row]);
    const highlights: Record<string, string> = {};

    for (let i = 0; i < n; i++) {
        if (!diagonalMatrix[i][i]) {
            diagonalMatrix[i][i] = 1;
            highlights[`${i},${i}`] = "var(--orange)";
        }
    }

    steps.push({
        title: "Paso 1: agregar 1 en la diagonal",
        description:  
            `Se hace una copia de la matriz y se coloca 1 en su diagonal (celdas naranja) 
            para que cada nodo se alcance a sí mismo. La matriz original del grafo no se modifica.`,
        matrix: diagonalMatrix.map(row => [...row]),
        rows: ids,
        columns: ids,
        highlights,
        blocks: []
    });

    // Calculate transitivity using intermediate nodes (path matrix)
    const pathsMatrix = diagonalMatrix.map(row => [...row]);
    
    for (let k = 0; k < n; k++) {
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n; j++) {
                if (!pathsMatrix[i][j] && pathsMatrix[i][k] && pathsMatrix[k][j]) {
                    pathsMatrix[i][j] = 1;
                }
            }
        }
    }

    const pathsHighlights: Record<string, string> = {};

    for (let i = 0; i < n; i++) {
        for (let j = 0; j <n; j++) {
            if (pathsMatrix[i][j] === 1) {
                pathsHighlights[`${i},${j}`] = COLORS[0];
            }
        }

    }

    steps.push({
        title: "Paso 2: matriz de caminos",
        description:  
            `Se calcula la matriz de caminos considerando todas las posibles conexiones 
            entre los nodos. Se muestra directamente el resultado final de la matriz.`,
        matrix: pathsMatrix.map(row => [...row]),
        rows: ids,
        columns: ids,
        highlights: pathsHighlights,
        blocks: []
    });

    // Order rows by how many nodes each node can reach
    const rowCounts = pathsMatrix.map(row => countOnes(row));

    const compareRows = (a: number, b: number): number => { 
        for (let k = 0; k < n; k++) {
            if (pathsMatrix[a][k] !== pathsMatrix[b][k]) {
                return pathsMatrix[a][k] - pathsMatrix[b][k]
            }
        } return 0; 
    };

    const orderedNodes = [...ids].sort((a, b) => {
        const countDifference = rowCounts[b] - rowCounts[a];
        if (countDifference !== 0) {
            return countDifference;
        }

        const firstOneDifference = pathsMatrix[a].indexOf(1) - pathsMatrix[b].indexOf(1);
        if (firstOneDifference !== 0) {
            return firstOneDifference;
        }
        return compareRows(a, b);
    });

    const countsDescription = ids.map(i => `nodo ${i + 1}: ${rowCounts[i]}`).join(", ");
    const orderDescription = orderedNodes.map(i => i + 1).join(", ");
    const orderedHighlights: Record<string, string> = {};

    for (const i of orderedNodes) {
        for (const j of ids) {
            if (pathsMatrix[i][j] === 1) {
                orderedHighlights[`${i},${j}`] = COLORS[0];
            }
        }
    }

    steps.push({
        title: "Paso 3: ordenar las filas",
        description:  
            `Cantidad de 1 por fila → ${countsDescription}. Se ordenan de mayor a menor; 
            si empatan, va primero la fila cuyo primer 1 está más a la izquierda. 
            Orden de filas: ${orderDescription}`,
        matrix: orderedNodes.map(i => [...pathsMatrix[i]]),
        rows: orderedNodes,
        columns: ids,
        highlights: orderedHighlights,
        blocks: []
    });

    // Sort the columns according to the order of the rows, then group nodes that can reach each other
    const componentIds = Array(n).fill(-1);
    const components: Component[] = [];

    for (const i of orderedNodes) {
        if (componentIds[i] < 0) { 
            const nodes = ids.filter(j => {return pathsMatrix[i][j] && pathsMatrix[j][i]});
            const componentIndex = components.length;
            nodes.forEach(j => {componentIds[j] = componentIndex;});

            components.push({
                id:componentIndex + 1,
                nodes,
                color: COLORS[componentIndex % COLORS.length]
            });
        }
    }

    const blocks: ComponentBlock[] = components.map(component => {
        const positions = component.nodes.map(node => orderedNodes.indexOf(node));
        
        return {
            start: Math.min(...positions),
            end: Math.max(...positions),
            color: component.color,
        };
    });

    const reorderedMatrix = orderedNodes.map(i => orderedNodes.map(j => pathsMatrix[i][j]));
    const componentHighlights: Record<string, string> = {};

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            if (reorderedMatrix[i][j] === 1 && componentIds[orderedNodes[i]] === 
                componentIds[orderedNodes[j]]) {
                const componentIndex = componentIds[orderedNodes[i]];
                componentHighlights[`${orderedNodes[i]},${orderedNodes[j]}`] =
                COLORS[componentIndex % COLORS.length];
            }
        }
    }

    steps.push({
        title: "Paso 4: ordenar las columnas y hallar los bloques",
        description:  
            `Se reordenan las columnas con el mismo orden de las filas. Los bloques 
            cuadrados diagonales de unos (cuadros de color) son las componentes 
            conexas: ${components.map(component => `V${component.id} = 
                {${component.nodes.map(node => node + 1).join(", ")}}`).join(", ")}.`,
        matrix: reorderedMatrix,
        rows: orderedNodes,
        columns: orderedNodes,
        highlights: componentHighlights,
        blocks
    });

    const nodeColors = ids.map(node => {
        const componentIndex = componentIds[node];
        return COLORS[componentIndex % COLORS.length];
    });

    return { steps, components, nodeColors };
}