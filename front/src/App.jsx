// Libraries
import React from "react";
import { Routes, Route } from "react-router-dom";

// Context
import { AuthProvider } from "./context/AuthContext";

// Components
import AppLayout from "./components/layouts/AppLayout";

// Pages
import Dashboard from "./pages/Dashboard";
import Measurements from "@/pages/Measurements";
import Standards from "./pages/Standards";
import Capabilities from "./pages/Capabilities";
import Settings from "./pages/Settings";
import KPIs from "./pages/KPIs";

export default function App() {
    return (
        <AuthProvider>
            <AppLayout>
                <Routes>
                    {/* Dashboard / Home */}
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/notifications" element={<div>صفحة الإشعارات (قريباً)</div>} />

                    {/* Structural Pages */}
                    <Route path="/criteria" element={<Standards />} />
                    <Route path="/capabilities" element={<Capabilities />} />
                    <Route path="/kpis" element={<KPIs />} />

                    {/* Operational Pages */}
                    <Route path="/measurements" element={<Measurements />} />
                    <Route path="/evidence" element={<div>صفحة الأدلة (قريباً)</div>} />
                    <Route path="/workflow" element={<div>صفحة سير العمل (قريباً)</div>} />

                    {/* Admin Pages */}
                    <Route path="/users" element={<div>صفحة المستخدمين (قريباً)</div>} />
                    <Route path="/org-units" element={<div>صفحة الوحدات التنظيمية (قريباً)</div>} />

                    {/* Settings Page */}
                    <Route path="/settings" element={<Settings />} />

                    {/* 4. Fallback (404) */}
                    <Route
                        path="*"
                        element={<div className="p-10 text-center">404 - الصفحة غير موجودة</div>}
                    />
                </Routes>
            </AppLayout>
        </AuthProvider>
    );
}
