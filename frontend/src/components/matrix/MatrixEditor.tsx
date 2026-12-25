import type { AdjacencyMatrix } from "../../interfaces/graph";

interface MatrixEditorProps {
    matrix: AdjacencyMatrix;
    onMatrixChange: (matrix: AdjacencyMatrix) => void;
}

function MatrixEditor({ matrix, onMatrixChange }: MatrixEditorProps) {
    function toggleConnection(rowIndex: number, columnIndex: number) {
        const updatedMatrix = matrix.map(row => [...row]);

        updatedMatrix[rowIndex][columnIndex] = updatedMatrix [rowIndex][columnIndex] === 1 ? 0 : 1;
        onMatrixChange(updatedMatrix);
    }

    return(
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
                                <td key={columnIndex}>
                                    <button type="button" 
                                        className={value === 1 ? "connection-active" : ""} 
                                        onClick={() => toggleConnection(rowIndex, columnIndex)}>
                                            {value}
                                    </button>
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default MatrixEditor;