import { AppProvider, useAppState } from './context/AppProvider.jsx';
import EvidenceGrid from './components/EvidenceGrid.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';
import './App.css';

function DashboardHeader() {
  const { theme } = useAppState();
  return <header className="dashboard-header"><h1>Lab 5</h1><ThemeToggle theme={theme} /></header>;
}
export default function App() {
  return <AppProvider><main className="dashboard"><DashboardHeader /><EvidenceGrid /></main></AppProvider>;
}
