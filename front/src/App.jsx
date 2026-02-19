import React from "react";
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from "./context/AuthContext";

import AppLayout from "./components/layouts/AppLayout";
import Dashboard from "./pages/Dashboard";
import Measurements from "@/pages/Measurements";
import Standards from "./pages/Standards";
import Capabilities from "./pages/Capabilities";

function App() {
  return (
    // Wrap everything in AuthProvider
    <AuthProvider>
      <AppLayout>
        <Routes>
          {/* Dashboard / Home */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/notifications" element={<div>صفحة الإشعارات (قريباً)</div>} />

          {/* Structural Pages */}
          <Route path="/criteria" element={<Standards />} />
          <Route path="/capabilities" element={<Capabilities />} />
          <Route path="/kpis" element={<div>صفحة مؤشرات الأداء (قريباً)</div>} />

          {/* Operational Pages */}
          <Route path="/measurements" element={<Measurements />} />
          <Route path="/evidence" element={<div>صفحة الأدلة (قريباً)</div>} />
          <Route path="/workflow" element={<div>صفحة سير العمل (قريباً)</div>} />

          {/* Admin Pages */}
          <Route path="/users" element={<div>صفحة المستخدمين (قريباً)</div>} />
          <Route path="/org-units" element={<div>صفحة الوحدات التنظيمية (قريباً)</div>} />

          {/* 4. Fallback (404) */}
          <Route path="*" element={<div className="p-10 text-center">404 - الصفحة غير موجودة</div>} />
        </Routes>
      </AppLayout>
    </AuthProvider>
  );
}

export default App;