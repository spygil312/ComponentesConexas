import type { AdjacencyMatrix as Matrix } from "../../interfaces/graph";

interface AdjacencyMatrixProps {
    matrix: Matrix;
}

function AdjacencyMatrix({ matrix }: AdjacencyMatrixProps) {
    return (
        <div className="matrix-container">
            <table className="adjacency-matrix">
                <thead>
                    <tr>
                        <th></th>
                        {matrix.map((_, index) => (<th key={index}>V{index + 1}</th>))}
                    </tr>
                </thead>

                <tbody>
                    {matrix.map((row, rowIndex) => (
                        <tr key={rowIndex}>
                            <th>V{rowIndex + 1}</th>

                            {row.map((value, columnIndex) => (
                                <td key={columnIndex} 
                                    className={value === 1 ? "connection-active" : ""}>
                                    {value}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default AdjacencyMatrix;