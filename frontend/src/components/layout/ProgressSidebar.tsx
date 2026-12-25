import type { GraphStage } from "../../interfaces/graph";

interface ProgressProps {
    currentStage: GraphStage;
    onNavigate: (stage: GraphStage) => void;
    nodeCount: number | null;
    graphType: string | null;
    hasGraph: boolean;
    hasResult: boolean;
}

const STEPS: { id: GraphStage; label: string }[] = [
    {id: "nodos", label: "Número de nodos"},
    {id: "tipo", label: "Tipo de grafo"},
    {id: "generar", label: "Generar grafo"},
    {id: "matriz", label: "Matriz y grafo"},
    {id: "conexas", label: "Componentes conexas"},
    {id: "resultado", label: "Resultado final"},
];

function ProgressSidebar({ currentStage, onNavigate, nodeCount, graphType, hasGraph, hasResult }: 
    ProgressProps) {

    function isUnlocked(stage: GraphStage): boolean {
        switch(stage) {
            case "nodos": return true;
            case "tipo": return nodeCount !== null;
            case "generar": return nodeCount !== null && graphType !== null;
            case "matriz": return hasGraph;
            case "conexas": return hasResult;
            case "resultado": return hasResult;
            default: return false;
        }
    }

    function isCompleted(stage: GraphStage): boolean {
        switch(stage) {
            case "nodos": return nodeCount !== null;
            case "tipo": return graphType !== null;
            case "generar": case "matriz": return hasGraph;
            case "conexas": case "resultado": return hasResult;
            default: return false;
        }
    }

    return(
        <aside className="sidebar">
            <h2>Progreso</h2>
            <ol className="progress-list">
                {STEPS.map((step, index) => {
                    const unlocked = isUnlocked(step.id);
                    const completed = isCompleted(step.id);
                    const active = currentStage === step.id;

                    return (
                        <li key={step.id} className={`${completed ? "completed" : ""} 
                        ${active ? "active": ""} ${!unlocked ? "locked" : ""}`}>
                            
                            <button type="button" disabled={!unlocked} 
                                onClick={() => onNavigate(step.id)}>
                                
                                <span className={`progress-number ${!unlocked ? "locked":""}`}>
                                    {!unlocked ? "🔒" : completed && !active ? "✓" : index + 1}
                                </span>
                                <span>{step.label}</span>
                            </button>
                        </li>
                    );
                })}
            </ol>
        </aside>
    )
}

export default ProgressSidebar;