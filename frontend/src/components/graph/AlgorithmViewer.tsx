import type { AlgorithmStep } from "../../interfaces/algorithm";

import ProcessMatrix from "../matrix/ProcessMatrix";
import StepNavigation from "./StepNavigation";
import AlgorithmProgress from "./AlgorithmProgress";

interface AlgorithmViewerProps {
    step: AlgorithmStep;
    currentStep: number;
    totalSteps: number;
    onPrevious: () => void;
    onNext: () => void;
}

function AlgorithmViewer ({step, currentStep, totalSteps, onPrevious, onNext}: 
    AlgorithmViewerProps) {

    return (
        <section className="algorithm-viewer">
            <h2>5. Componentes conexas</h2>
            <AlgorithmProgress currentStep={currentStep} totalSteps={totalSteps}/>
            <ProcessMatrix step={step}/>
            <StepNavigation currentStep={currentStep} totalSteps={totalSteps} 
                onPrevious={onPrevious} onNext={onNext}/>
        </section>
    );
}

export default AlgorithmViewer;