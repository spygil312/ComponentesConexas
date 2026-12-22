import type { GraphType } from "../../interfaces/graph";

interface GraphActionsProps {
    graphType: GraphType | null;
    onGenerate: () => void;
    onClear: () => void;
    onConfirm: () => void;
    canConfirm: boolean;
}

function GraphActions({graphType, onGenerate, onClear, onConfirm, canConfirm}: 
    GraphActionsProps) {

    return (
        <div className="graph-actions">
            {graphType === "aleatorio" ? (
                <>
                    <button type="button" className="generate-button" 
                        onClick={onGenerate}>🎲 Generar otro</button>
                    <button type="button" onClick={onConfirm}>Continuar</button> 
                </>
            ) : graphType === "manual" ? (
                <>
                    <button type="button" onClick={onConfirm} disabled={!canConfirm}>
                        Confirmar grafo</button>
                    <button type="button" className="clear-button" 
                        onClick={onClear}>Limpiar grafo</button>
                </>
            ): null}
        </div>
    );
}

export default GraphActions;