import { useState } from "react";
import type { NodeCount } from "../../interfaces/graph";

interface GraphControlsProps {
    nodeCount: NodeCount | null;
    onNodeCountChange: (count: NodeCount) => void;
}

function GraphControls({ nodeCount, onNodeCountChange }: GraphControlsProps) {
    const nodeOptions: NodeCount[] = [4, 5, 6, 7, 8, 9, 10, 11, 12];
    const [selectedCount, setSelectedCount] = useState<NodeCount | null>(nodeCount);

    return (
        <div className="graph-controls">
            <div className="node-count-field">
                <label htmlFor="node-count">Nodos</label>
                <select id="node-count" value={selectedCount ?? ""} onChange={(event) => 
                    setSelectedCount(Number(event.target.value) as NodeCount)}>

                    <option value="" disabled>Selecciona el número de nodos</option>
                    {nodeOptions.map((count) => (
                        <option key={count} value={count}>{count} nodos</option>
                    ))}
                </select>
            </div>

            <button type="button" onClick={() => {
                if (selectedCount !== null) {
                    onNodeCountChange(selectedCount);
                }
            }} disabled={selectedCount === null}>Continuar
            </button>
        </div>
    );
}

export default GraphControls;