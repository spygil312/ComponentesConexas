import type { PointerEvent } from "react";
import type { GraphPosition, AdjacencyMatrix } from "../../interfaces/graph";

interface GraphCanvasProps {
    positions: GraphPosition[];
    matrix: AdjacencyMatrix;
    nodeColors?: string[];
    onPositionsChange: (positions: GraphPosition[]) => void;
}

function GraphCanvas({ positions, matrix, nodeColors = [], onPositionsChange }: GraphCanvasProps) {
    function handlePointerDown(event: PointerEvent<SVGGElement>, index: number) {
        event.preventDefault();
        event.currentTarget.setPointerCapture(event.pointerId);

        const svgElement = event.currentTarget.ownerSVGElement;
        if (!svgElement) return;

        const svg: SVGSVGElement = svgElement;

        // Convert screen coordinates to SVG coordinates and keeps the node inside the canvas
        function handlePointerMove(moveEvent: globalThis.PointerEvent) {
            const matrix = svg.getScreenCTM();
            if (!matrix) return;

            const point = svg.createSVGPoint();
            point.x = moveEvent.clientX;
            point.y = moveEvent.clientY;

            const svgPoint = point.matrixTransform(matrix.inverse());

            const newPositions = positions.map((position, i) =>
                i === index ? [
                    Math.max(19, Math.min(301, svgPoint.x)),
                    Math.max(19, Math.min(301, svgPoint.y)), 
                ] as GraphPosition : position
            ); onPositionsChange(newPositions);
        }

        function handlePointerUp() {
            svg.removeEventListener("pointermove", handlePointerMove);
            svg.removeEventListener("pointerup", handlePointerUp);
            svg.removeEventListener("pointercancel", handlePointerUp);
        }
        svg.addEventListener("pointermove", handlePointerMove);
        svg.addEventListener("pointerup", handlePointerUp);
        svg.addEventListener("pointercancel", handlePointerUp);
    }

    return(
        <svg className="graph-canvas" viewBox="0 0 320 320" role="img" 
            aria-label="Representación visual del grafo">
            <defs>
                <marker id="arrow" viewBox="0 0 12 12" markerWidth="12" markerHeight="12" 
                    refX="10" refY="6" orient="auto" markerUnits="userSpaceOnUse"> 
                    <path d="M2,2 L10,6 L2,10" fill="none" stroke="var(--blue)" strokeWidth="1.5"
                        strokeLinecap="round" strokeLinejoin="round"/>
                </marker>
            </defs>
            
            {matrix.map((row, i) =>
                row.map((connection, j) => {
                    if (connection !== 1) return null;

                    const [x1, y1] = positions[i];
                    const [x2, y2] = positions[j];

                    if (i === j) {
                        return (
                            <path key={`${i}-${j}`} 
                                d={`M ${x1 - 8} ${y1 - 15} C ${x1 - 45} ${y1 - 55}, 
                                    ${x1 + 45} ${y1 - 55}, ${x1 + 8} ${y1 - 15}`}
                                fill="none" stroke="var(--blue)" strokeWidth="2" 
                                markerEnd="url(#arrow)"/>
                        );
                    }

                    const dx = x2 - x1;
                    const dy = y2 - y1;
                    const distance = Math.hypot(dx, dy);

                    const offset = 19;
                    const startX = x1 + (dx / distance) * offset;
                    const startY = y1 + (dy / distance) * offset;
                    const endX = x2 - (dx / distance) * offset;
                    const endY = y2 - (dy / distance) * offset;
                    
                    return (
                        <line key={`${i}-${j}`} x1={startX} y1={startY} x2={endX} y2={endY}
                            stroke="var(--blue)" strokeWidth="2" markerEnd="url(#arrow)"/>
                    );
                })
            )}
            
            {positions.map(([x, y], index) => (
                <g key={index} onPointerDown={(event) => handlePointerDown(event, index)}
                    style={{cursor: "grab", touchAction: "none"}}>
                    <circle cx={x} cy={y} r="19" fill={nodeColors[index] ?? "var(--blue)"}/>
                    <text x={x} y={y} textAnchor="middle" dominantBaseline="middle" fill="white"
                        pointerEvents="none">{index + 1}
                    </text>
                </g>
            ))}
        </svg>
    );
}

export default GraphCanvas;