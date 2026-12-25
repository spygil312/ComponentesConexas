interface AlgorithmProgressProps {
    currentStep: number;
    totalSteps: number;
}

function AlgorithmProgress({ currentStep, totalSteps }: AlgorithmProgressProps) {
    const progress = totalSteps > 0 ? (currentStep + 1) / totalSteps * 100 : 0;

    return (
        <div className="algorithm-progress">
            <div className="progress-info">
                <span>Progreso del algoritmo</span>
                <span>{Math.round(progress)}%</span>
            </div>

            <div className="progress-bar">
                <div className="progress-fill" style={{width: `${progress}%`}}/>
            </div>
        </div>
    );
}

export default AlgorithmProgress;