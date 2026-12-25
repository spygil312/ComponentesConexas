import type { AlgorithmStep } from "../../interfaces/algorithm";

interface ProcessMatrixProps {
    step: AlgorithmStep;
}

function ProcessMatrix({ step }: ProcessMatrixProps) {
    return (
        <div className="process-matrix">
            <h3>{step.title}</h3>
            <p>{step.description}</p>

            <div className="matrix-container">
                <table className="adjacency-matrix">
                    <thead>
                        <tr>
                            <th></th>
                            {step.columns.map((column) => 
                                (<th key={column}>V{column + 1}</th>))}
                        </tr>
                    </thead>

                    <tbody>
                        {step.matrix.map((row, rowIndex) => (
                            <tr key={step.rows[rowIndex]}>
                                <th>V{step.rows[rowIndex] + 1}</th>

                                {row.map((value, columnIndex) => {
                                    const key = `${step.rows[rowIndex]},${step.columns[columnIndex]}`;
                                    
                                    return(
                                        <td key={step.columns[columnIndex]} 
                                            style={{backgroundColor: step.highlights[key] ?? undefined}}>
                                                {value}
                                        </td>
                                    );
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default ProcessMatrix;