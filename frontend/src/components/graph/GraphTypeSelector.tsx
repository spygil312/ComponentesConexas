import type { GraphType } from "../../interfaces/graph";

interface GraphTypeSelectorProps {
    onGraphTypeChange: (type: GraphType) => void;
}

function GraphTypeSelector ({ onGraphTypeChange }: GraphTypeSelectorProps) {
    return (
        <div className="graph-type-selector">
            <button type="button" className="graph-type-button manual" 
                onClick={() => onGraphTypeChange("manual")}>🖊 Manual
            </button>

            <button type="button" className="graph-type-button random" 
                onClick={() => onGraphTypeChange("aleatorio")}>🎲 Aleatorio
            </button>
        </div>
    );
}

export default GraphTypeSelector;