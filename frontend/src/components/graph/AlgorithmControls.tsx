interface AlgorithmControlsProps {
    onExecute: () => void;
    disabled?: boolean;
}

function AlgorithmControls({ onExecute, disabled = false }: AlgorithmControlsProps) {
    return(
        <div className="algorithm-controls">
            <button type="button" className="algorithm-link" onClick={onExecute} 
                disabled={disabled}>
                Ejecutar algoritmo
            </button>
        </div>
    );
}

export default AlgorithmControls;