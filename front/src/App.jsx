import React from "react";
import AppLayout from "./components/layouts/AppLayout";
import Dashboard from "./pages/Dashboard";
import { AuthProvider } from "./context/AuthContext"; // Import Provider

function App() {
  return (
    // Wrap everything in AuthProvider
    <AuthProvider>
      <AppLayout>
        <Dashboard />
      </AppLayout>
    </AuthProvider>
  );
}

export default App;