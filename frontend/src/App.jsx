import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminLayout from "./pages/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageCredits from "./pages/admin/ManageCredits";
import ManageReports from "./pages/admin/ManageReports";
import ManageSessions from "./pages/admin/ManageSessions";
import ManageSkills from "./pages/admin/ManageSkills";
import ManageUsers from "./pages/admin/ManageUsers";
import VerifySkills from "./pages/admin/VerifySkills";
import AdminLogin from "./pages/admin/adminLogin";
import TeacherDashboard from "./pages/teacher/teacherDashboard";
import LearnerDashboard from "./pages/learner/learnerDashboard";


function App() {
    return (
        <BrowserRouter>
            <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/Register" element={<Register />} />
            <Route path="/admin" element={<AdminLayout />} >
            <Route path="adminDashboard" element={<AdminDashboard />} />
            <Route path="manageCredits" element={<ManageCredits />} />
            <Route path="manageReports" element={<ManageReports />} />
            <Route path="manageSessions" element={<ManageSessions/>} />
            <Route path="manageSkills" element={<ManageSkills />} />
            <Route path="manageUsers" element={<ManageUsers/>} />
            <Route path="verifySkills" element={<VerifySkills />} />
            
            </Route>
            <Route path="adminLogin" element={<AdminLogin />} />
            <Route path="/teacher/teacherDashboard" element={<TeacherDashboard />} />
            <Route path="/learner/learnerDashboard" element={<LearnerDashboard/>} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;