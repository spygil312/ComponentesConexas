import type { SavedGraph } from "../../interfaces/graph";

interface SavedGraphsProps {
    graphs: SavedGraph[];
    onLoad: (graph: SavedGraph) => void;
    onDelete: (id: number) => void;
}

// SQLite timestamps are UTC; this display them in Lima-Peru time
function formatDate(date: string): string {
    const utcDate = new Date(date.replace(" ", "T") + "Z");

    return utcDate.toLocaleString("es-PE", {
        timeZone: "America/Lima",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    });
}

function SavedGraphs({graphs, onLoad, onDelete}: SavedGraphsProps) {
    return(
        <section className="saved-graphs">
            <h2>Grafos guardados</h2>
            {graphs.length === 0 ? (<p>No hay grafos guardados todavía.</p>) : (
                <div className="saved-graphs-list">
                    {graphs.map((graph) => (
                        <article key={graph.id} className="saved-graph-card">
                            <h3>{graph.name}</h3>
                            <p>Nodos: {graph.nodeCount}</p>
                            <p>Tipo: {graph.graphType === "manual" ? "Manual" : "Aleatorio"}</p>
                            <p>Fecha: {formatDate(graph.createdAt)}</p>

                            <div className="saved-graph-actions">
                                <button type="button" onClick={() => onLoad(graph)}>
                                    Cargar grafo
                                </button>

                                <button type="button" onClick={() => onDelete(graph.id)}>
                                    Eliminar
                                </button>
                            </div>
                        </article>
                    ))}
                </div>)}
        </section>
    );
}

export default SavedGraphs;