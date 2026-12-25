import { useState } from "react";
import type useGraph from "../../hooks/useGraph";
import GraphCanvas from "./GraphCanvas";
import GraphControls from "./GraphControls";
import GraphTypeSelector from "./GraphTypeSelector";
import GraphActions from "./GraphActions";
import MatrixEditor from "../matrix/MatrixEditor";
import AdjacencyMatrix from "../matrix/AdjacencyMatrix";
import AlgorithmControls from "./AlgorithmControls";
import { useAuth } from "../../context/AuthContext";

interface GraphEditorProps {
    graph: ReturnType<typeof useGraph>;
}

function GraphEditor({ graph }: GraphEditorProps) {
    const { nodeCount, graphType, matrix, positions, algorithmResult, currentStage, 
        changeNodeCount, changeGraphType, generateGraph, clearGraph, updateMatrix, 
        updatePositions, executeAlgorithm, confirmGraph } = graph;
    
    const { isAuthenticated } = useAuth();
    const [graphName, setGraphName] = useState("");

    async function handleSaveGraph() {
        const name = graphName.trim();

        if (!name) {
            alert("Debes ingresar un nombre para el grafo.");
            return;
        }

        try{
            await graph.saveGraph(name);
            setGraphName("");
            alert("Grafo guardado correctamente.");
        } catch {
            alert("No se pudo guardar el grafo.");
        }
    }

    return(
        <div className="graph-editor">
            {currentStage === "nodos" && (
                <>
                    <h2>1. Número de nodos</h2>
                    <p>Elige un valor entre 4 y 12.</p>
                    <GraphControls nodeCount={nodeCount} onNodeCountChange={changeNodeCount}/>
                </>
            )}

            {currentStage === "tipo" && (
                <>
                    <h2>2. Tipo de grafo</h2>
                    <p>¿Cómo quieres construir las conexiones?</p>
                    <GraphTypeSelector onGraphTypeChange={changeGraphType}/>
                </>
            )}

            {currentStage === "generar" && graphType === "manual" && (
                <>
                    <h2>3. Conexiones del grafo</h2>
                    <p>Fila = nodo origen · Columna = nodo destino. 
                        Haz clic en una celda para cambiarla.</p>

                    <div className="graph-workspace">
                        <div className="graph-workspace-section">
                            <h3>Grafo</h3>
                            <GraphCanvas positions={positions} matrix={matrix} 
                                onPositionsChange ={updatePositions}/>
                        </div>

                        <div className="graph-workspace-section">
                            <h3>Editar conexiones</h3>
                            <MatrixEditor matrix={matrix} onMatrixChange={updateMatrix}/>
                        </div>
                    </div>
                    
                    <GraphActions graphType={graphType} onGenerate={generateGraph} 
                        onClear={clearGraph} onConfirm={confirmGraph}
                        canConfirm={matrix.some(row => row.some(value => value === 1))}/>
                </>
            )}

            {currentStage === "generar" && graphType === "aleatorio" && (
                <>
                    <h2>3. Grafo aleatorio</h2>
                    <p>Ya hay un grafo generado. Puedes crear otro o seguir.</p>
                    <GraphActions graphType={graphType} onGenerate={generateGraph}
                    onClear={clearGraph} onConfirm={confirmGraph} canConfirm={true}/>
                </>
            )}

            {currentStage === "matriz" && (
                <>
                    <h2>4. Matriz y grafo asociado</h2>
                    {isAuthenticated && (
                        <div className="save-graph-section">
                            <div className="save-graph-form">
                                <label htmlFor="graph-name">Nombre del grafo: </label>
                                <input id="graph-name" type="text" value={graphName} 
                                    onChange={(event) => setGraphName(event.target.value)}
                                    placeholder=" Ej. Grafo de prueba"/>
                            </div>
                            <button type="button" className="save-graph-button" 
                                onClick={handleSaveGraph} 
                                disabled={!graphName.trim()}>Guardar grafo</button>
                        </div>
                    )}

                    <div className="graph-workspace">
                        <div className="graph-workspace-section">
                            <h3>Grafo</h3>
                            <GraphCanvas positions={positions} matrix={matrix} 
                                nodeColors={algorithmResult?.nodeColors}
                                onPositionsChange={updatePositions}/>
                        </div>

                        <div className="graph-workspace-section">
                            <h3>Matriz de adyacencia</h3>
                            <AdjacencyMatrix matrix={matrix}/>
                        </div>
                    </div>
                    
                    <AlgorithmControls onExecute={executeAlgorithm} 
                        disabled={matrix.every(row => row.every(value => value === 0))}/>
                </>
            )}
        </div>
    );
}

export default GraphEditor;