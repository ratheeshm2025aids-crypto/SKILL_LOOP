import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/admin/adminDashboard.jsx";
import AdminLayout from "./pages/admin/adminLayout.jsx"
import AdminLogin from "./pages/admin/adminLogin.jsx";
import ManageCredits from "./pages/admin/manageCredits.jsx";
import ManageReports from "./pages/admin/manageReports.jsx";
import ManageSessions from "./pages/admin/manageSessions.jsx";
import ManageSkills from "./pages/admin/manageSkills.jsx";
import ManageUsers from "./pages/admin/manageUsers.jsx";
import VerifySkills from "./pages/admin/verifySkills.jsx";




import CareerGoals from "./pages/common/CareerGoals.jsx";
import CreditsWallet from "./pages/common/CreditsWallet.jsx";
import MyProfile from "./pages/common/MyProfile.jsx";
import MySessions from "./pages/common/MySessions.jsx";
import MySkills from "./pages/common/MySkills.jsx";
import SkillAssessment from "./pages/common/SkillAssessment.jsx";

import FindTeachers from "./pages/learner/FindTeachers.jsx";
import LearningProgress from "./pages/learner/LearningProgress.jsx";
import LearningRequests from "./pages/learner/LearningRequests.jsx";
import LearningRoadmap from "./pages/learner/LearningRoadmap.jsx";
import SkillGapAnalysis from "./pages/learner/SkillGapAnalysis.jsx";


import LearningMaterials from "./pages/teacher/LearningMaterials.jsx";
import MyTeachingSkills from "./pages/teacher/MyTeachingSkills.jsx";
import TeachingHistory from "./pages/teacher/TeachingHistory.jsx";
import TeachingRequests from "./pages/teacher/TeachingRequests.jsx";
import TeacherDashboard from "./pages/teacher/teacherDashboard.jsx";
import LearnerDashboard from "./pages/learner/learnerDashboard.jsx";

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
            <Route path="/teacher/TeacherDashboard" element={<TeacherDashboard/>}/>
            <Route path="/learner/LearnerDashboard" element={<LearnerDashboard/>}/>

            <Route path="/common/CareerGoals" element={<CareerGoals />} />
            <Route path="/common/CreditsWallet" element={<CreditsWallet />} />
            <Route path="/common/MyProfile" element={<MyProfile />} />
            <Route path="/common/MySessions" element={<MySessions />} />
            <Route path="/common/MySkills" element={<MySkills />} />
            <Route path="/common/SkillAssessment" element={<SkillAssessment />} />


            <Route path="/learner/FindTeachers" element={<FindTeachers />} />
            <Route path="/learner/LearningProgress" element={<LearningProgress />} />
            <Route path="/learner/LearningRequests" element={<LearningRequests />} />
            <Route path="/learner/LearningRoadmap" element={<LearningRoadmap />} />
            <Route path="/learner/SkillGapAnalysis" element={<SkillGapAnalysis />} />


          <Route path="/teacher/LearningMaterials" element={<LearningMaterials />} />
        <Route path="/teacher/MyTeachingSkills" element={<MyTeachingSkills />} />
        <Route path="/teacher/TeachingHistory" element={<TeachingHistory />} />
         <Route path="/teacher/TeachingRequests" element={<TeachingRequests />} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;