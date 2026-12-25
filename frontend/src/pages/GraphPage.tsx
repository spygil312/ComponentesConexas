import GraphEditor from "../components/graph/GraphEditor";
import ResultsPanel from "../components/graph/ResultsPanel";
import AlgorithmViewer from "../components/graph/AlgorithmViewer";
import SavedGraphs from "../components/graph/SavedGraphs";
import type useGraph from "../hooks/useGraph";
import type { GraphStage } from "../interfaces/graph";

interface GraphPageProps {
    graph: ReturnType<typeof useGraph>;
}

function GraphPage ({ graph }: GraphPageProps) {
    const stage: GraphStage = graph.currentStage;

    return (
        <div className="graph-layout">
            <div className="graph-page">
                {(stage === "nodos" || stage === "tipo" || stage === "generar" 
                    || stage === "matriz") && (<GraphEditor graph={graph}/>)}

                {stage === "conexas" && graph.algorithmResult && (
                    <AlgorithmViewer 
                        step={graph.algorithmResult.steps[graph.currentStep]} 
                        currentStep={graph.currentStep}
                        totalSteps={graph.algorithmResult.steps.length}
                        onPrevious={graph.previousStep}
                        onNext={graph.nextStep}
                    />
                )}
                {stage === "resultado" && (<ResultsPanel result={graph.algorithmResult}
                    positions={graph.positions} matrix={graph.matrix}
                    onPositionsChange={graph.updatePositions}/>)}
            </div>
                <SavedGraphs graphs={graph.savedGraphs} onLoad={graph.loadGraph} 
                    onDelete={graph.removeGraph}/>
        </div>
        
    );
}

export default GraphPage;