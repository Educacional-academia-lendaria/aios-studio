import { Routes, Route } from "react-router-dom";
import AppShell from "./components/layout/AppShell";
import Dashboard from "./pages/Dashboard";
import Agents from "./pages/Agents";
import Stories from "./pages/Stories";
import Editor from "./pages/Editor";
import Settings from "./pages/Settings";
import ToastContainer from "./components/ui/Toast";

function App() {
  return (
    <>
      <AppShell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/agentes" element={<Agents />} />
          <Route path="/stories" element={<Stories />} />
          <Route path="/editor" element={<Editor />} />
          <Route path="/configuracoes" element={<Settings />} />
        </Routes>
      </AppShell>
      <ToastContainer />
    </>
  );
}

export default App;
