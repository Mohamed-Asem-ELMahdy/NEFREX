// Libraries
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Context
import { AuthProvider } from "@/context/AuthContextProvider";

// Components
import AppLayout from "./components/layouts/AppLayout";
import ProtectedRoute from "./components/layouts/ProtectedLayout";
import PublicRoute from "./components/layouts/PublicRoute";

// Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Measurements from "@/pages/Measurements";
import Standards from "./pages/Standards";
import Capabilities from "./pages/Capabilities";
import Settings from "./pages/Settings";
import KPIs from "./pages/KPIs";
import OrganizationUnits from "./pages/OrganizationUnits";
import About from "./pages/About";
import Observations from "./pages/Observations";

export default function App() {
    return (
        <AuthProvider>
            <Routes>
                {/* 1. Public Routes - Redirect to dashboard if already logged in */}
                <Route
                    path="/login"
                    element={
                        <PublicRoute>
                            <Login />
                        </PublicRoute>
                    }
                />
                <Route
                    path="/register"
                    element={
                        <PublicRoute>
                            <Register />
                        </PublicRoute>
                    }
                />

                {/* 2. Protected Routes */}
                <Route element={<ProtectedRoute />}>
                    <Route
                        path="*"
                        element={
                            <AppLayout>
                                <Routes>
                                    {/* Navigation to dashboard after login */}
                                    <Route path="/" element={<Navigate to="/dashboard" />} />
                                    {/* Dashboard / Home */}
                                    <Route path="/dashboard" element={<Dashboard />} />
                                    <Route
                                        path="/notifications"
                                        element={<div>صفحة الإشعارات (قريباً)</div>}
                                    />

                                    {/* Structural Pages */}
                                    <Route path="/criteria" element={<Standards />} />
                                    <Route path="/capabilities" element={<Capabilities />} />
                                    <Route path="/kpis" element={<KPIs />} />

                                    {/* Operational Pages */}
                                    <Route path="/measurements" element={<Measurements />} />
                                    <Route path="/observations" element={<Observations />} />
                                    <Route
                                        path="/evidence"
                                        element={<div>صفحة الأدلة (قريباً)</div>}
                                    />
                                    <Route
                                        path="/workflow"
                                        element={<div>صفحة سير العمل (قريباً)</div>}
                                    />

                                    {/* Intelligent Institutional Enablement Pages */}
                                    <Route
                                        path="/request-hub"
                                        element={<div>صفحة مركز الطلبات تحت الإختبار (قريباً)</div>}
                                    />
                                    <Route
                                        path="/mechanisms"
                                        element={<div>صفحة الآليات (قريباً)</div>}
                                    />
                                    <Route
                                        path="/reports"
                                        element={<div>صفحة التقارير (قريباً)</div>}
                                    />

                                    {/* Admin Pages */}
                                    <Route
                                        path="/users"
                                        element={<div>صفحة المستخدمين (قريباً)</div>}
                                    />
                                    <Route path="/org-units" element={<OrganizationUnits />} />

                                    {/* about Page */}
                                    <Route path="/about" element={<About />} />

                                    {/* Settings Page */}
                                    <Route path="/settings" element={<Settings />} />

                                    {/* 4. Fallback (404) */}
                                    <Route
                                        path="*"
                                        element={
                                            <div className="p-10 text-center">
                                                404 - الصفحة غير موجودة
                                            </div>
                                        }
                                    />
                                </Routes>
                            </AppLayout>
                        }
                    />
                </Route>
            </Routes>
        </AuthProvider>
    );
}
