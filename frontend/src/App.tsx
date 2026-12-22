import "./App.css";

import Header from "./components/layout/Header";
import ProgressSidebar from "./components/layout/ProgressSidebar";
import WorkArea from "./components/layout/WorkArea";
import GraphPage from "./pages/GraphPage";
import useGraph from "./hooks/useGraph";
import useTheme from "./hooks/useTheme";

function App() {
  const { theme, toggleTheme } = useTheme();
  const graph = useGraph();
    
    return (
      <div className="app">
        <Header theme={theme} onToggleTheme={toggleTheme}/>

        <div className="app-layout">
          <ProgressSidebar
            currentStage={graph.currentStage}
            onNavigate={graph.goToStage}
            nodeCount={graph.nodeCount}
            graphType={graph.graphType}
            hasGraph={graph.matrix.some(row => row.some(value => value === 1))}
            hasResult={graph.algorithmResult !== null}/>

          <div className="main-content">
            <WorkArea>
              <GraphPage graph={graph}/>
            </WorkArea>
          </div>
        </div>
      </div>
    );
}

export default App;