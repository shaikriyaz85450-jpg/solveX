import { Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/context/ThemeContext";
import { ProblemsProvider } from "@/context/ProblemsContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import { AppLayout } from "@/components/AppLayout";

import Auth from "@/pages/Auth";
import Dashboard from "@/pages/Dashboard";
import Problems from "@/pages/Problems";
import AddProblem from "@/pages/AddProblem";
import Collections from "@/pages/Collections";
import ResetPassword from "@/pages/ResetPassword";
import ResetPasswordConfirm from "@/pages/ResetPasswordConfirm";
import NotFound from "@/pages/NotFound";

export default function App() {
  return (
    <ThemeProvider>
      <ProblemsProvider>
        <Routes>
          {/* PUBLIC ROUTES */}
          <Route path="/" element={<Auth />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route
            path="/reset-password-confirm"
            element={<ResetPasswordConfirm />}
          />

          {/* PROTECTED ROUTES */}
          <Route
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/problems" element={<Problems />} />
            <Route path="/add-problem" element={<AddProblem />} />
            <Route path="/collections" element={<Collections />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </ProblemsProvider>
    </ThemeProvider>
  );
}
