import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider, useAuth } from "./AuthContext";
import AuthPage from "./components/AuthPage";
import Dashboard from "./components/Dashboard";
import Home from "./components/Home";
import ServiceSelection from "./components/ServiceSelection";
import LandingPage from "./components/LandingPage";
import SchemeFinder from "./components/SchemeFinder";

function ProtectedDashboard() {
  const { user, loading, sessionError } = useAuth();
  if (loading) return <div className="auth-loading" role="status">Checking your account...</div>;
  if (sessionError) return <div className="auth-loading" role="alert">{sessionError}</div>;
  return user ? <Dashboard /> : <Navigate to="/login" replace />;
}
function App() {
  return <BrowserRouter><AuthProvider><Routes>
    <Route path="/" element={<LandingPage />} />
    <Route path="/login" element={<AuthPage key="login" mode="login" />} />
    <Route path="/signup" element={<AuthPage key="signup" mode="signup" />} />
    <Route path="/scheme" element={<SchemeFinder />} />
    <Route path="/dashboard" element={<ProtectedDashboard />}>
      <Route index element={<ServiceSelection />} />
      <Route path="documents" element={<Home />} />
    </Route>
  </Routes></AuthProvider></BrowserRouter>;
}
export default App;
