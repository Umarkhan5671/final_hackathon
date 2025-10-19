import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/UserLogin";
import UserSignup from "./components/UserSignup";
import Dashboard from "./components/UserDashboard";
import AddMemberForm from "./components/AddFamilyMemberForm";
import ViewMember from "./components/FamilyMemberDetail";
import AddReportForm from "./components/AddReportForm";
import UploadReport from "./components/UploadReport";
import AddVitals from "./components/AddVitals";
import ViewReport from "./components/ViewReport";

function App() {
  const token = localStorage.getItem("token"); // Check login

  return (
    <BrowserRouter>
      <Routes>
        {/* Default route redirect to login */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/user/signup" element={<UserSignup />} />

        {/* Protected routes */}
        <Route
          path="/dashboard"
          element={token ? <Dashboard /> : <Navigate to="/login" />}
        />

        {/* Family member modals/forms */}
        <Route
          path="/dashboard/add-member"
          element={token ? <AddMemberForm /> : <Navigate to="/login" />}
        />
        <Route
          path="/dashboard/member/:id"
          element={token ? <ViewMember /> : <Navigate to="/login" />}
        />
        <Route
          path="/dashboard/member/:id/add-report"
          element={token ? <AddReportForm /> : <Navigate to="/login" />}
        />

        {/* Other protected routes */}
        <Route
          path="/upload"
          element={token ? <UploadReport /> : <Navigate to="/login" />}
        />
        <Route
          path="/vitals"
          element={token ? <AddVitals /> : <Navigate to="/login" />}
        />
        <Route
          path="/report/:id"
          element={token ? <ViewReport /> : <Navigate to="/login" />}
        />

        {/* Catch-all route */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
