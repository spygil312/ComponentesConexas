interface StepNavigationProps {
    currentStep: number;
    totalSteps: number;
    onPrevious: () => void;
    onNext: () => void;
}

function StepNavigation({ currentStep, totalSteps, onPrevious, onNext }: StepNavigationProps) {
    return (
        <div className="step-navigation">
            <button type="button" onClick={onPrevious} 
                disabled={currentStep <= 0}>Anterior
            </button>
            <span>Paso {currentStep + 1} de {totalSteps}</span>

            <button type="button" className="next-step-button" onClick={onNext}>
                {currentStep >= totalSteps - 1 ? "Resultado" : "Siguiente"}
            </button>
        </div>
    );
}

export default StepNavigation;