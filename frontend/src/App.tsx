import { useState } from "react";
import "./App.css";
import Header from "./components/layout/Header";
import ProgressSidebar from "./components/layout/ProgressSidebar";
import WorkArea from "./components/layout/WorkArea";
import GraphPage from "./pages/GraphPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import useGraph from "./hooks/useGraph";
import useTheme from "./hooks/useTheme";
import { useAuth } from "./context/AuthContext";

function App() {
  const { theme, toggleTheme } = useTheme();
  const graph = useGraph();
  const { isAuthenticated } = useAuth();
  const [authPage, setAuthPage] = useState<"login" | "register" | null>(null);

    return (
      <div className="app">
        <Header theme={theme} onToggleTheme={toggleTheme} onNavigate={setAuthPage} 
          showHomeButton={authPage!==null}/>

        {authPage === "login" && !isAuthenticated ? (<LoginPage onNavigate={setAuthPage}/>):
          authPage === "register" && !isAuthenticated ? (<RegisterPage onNavigate={setAuthPage}/>):
          (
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
          )}
      </div>
    );
}

export default App;