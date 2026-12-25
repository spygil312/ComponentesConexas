import type { AlgorithmResult } from "../../interfaces/algorithm";
import type { GraphPosition, AdjacencyMatrix } from "../../interfaces/graph";
import GraphCanvas from "./GraphCanvas";

interface ResultsPanelProps {
    result: AlgorithmResult | null;
    positions: GraphPosition[];
    matrix: AdjacencyMatrix;
    onPositionsChange: (positions: GraphPosition[]) => void;
}

function ResultsPanel ({ result, positions, matrix, onPositionsChange }: ResultsPanelProps) {
    if (!result) {
        return (
            <section className="results-panel">
                <h2>Resultados</h2>
                <p>Todavía no se ha ejecutado el algoritmo.</p>
            </section>
        );
    }

    return(
        <section className="results-panel">
            <h2>6. Resumen de componentes conexas</h2>
            <p>El algoritmo ha identificado {result.components.length} componentes 
                conexas en el grafo.</p>

            <div className="graph-workspace">
                <div className="graph-workspace-section">
                    <h3>Grafo resultante</h3>
                    <GraphCanvas positions={positions} matrix={matrix} 
                        nodeColors={result.nodeColors} onPositionsChange={onPositionsChange}/>
                </div>

                <div className="graph-workspace-section">
                    <h3>Componentes conexas</h3>
                    <div className="components-list">
                        {result.components.map((component) => (
                            <div key={component.id} className="component-item">
                                <span className="component-color" 
                                    style={{backgroundColor: component.color}}/>
                                <strong>Componente {component.id}: </strong>
                                <span>{"{"}{component.nodes.map((node) => 
                                    `${node + 1}`).join(", ")}{"}"}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default ResultsPanel;