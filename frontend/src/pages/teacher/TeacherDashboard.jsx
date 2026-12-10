import { Link } from "react-router-dom";

function TeacherDashboard() {
    return (
        <div className="min-h-screen bg-gray-100 p-8">

            <h1 className="text-3xl font-bold mb-2">
                Welcome to SkillLoop!
            </h1>

            <h2 className="text-xl mb-8">
                Teacher Dashboard
            </h2>

            <h2 className="text-2xl font-semibold mb-4">
                Teaching Activities
            </h2>

            <div className="grid md:grid-cols-3 gap-5 mb-10">

                <Link to="/teacher/MyTeachingSkills"
                    className="bg-white p-6 rounded-lg shadow hover:shadow-lg">
                    <h3 className="text-xl font-semibold">My Teaching Skills</h3>
                    <p className="text-gray-600 mt-2">Add and manage your skills.</p>
                </Link>

                <Link to="/teacher/TeachingRequests"
                    className="bg-white p-6 rounded-lg shadow hover:shadow-lg">
                    <h3 className="text-xl font-semibold">Teaching Requests</h3>
                    <p className="text-gray-600 mt-2">View student requests.</p>
                </Link>

                <Link to="/teacher/TeachingHistory"
                    className="bg-white p-6 rounded-lg shadow hover:shadow-lg">
                    <h3 className="text-xl font-semibold">Teaching History</h3>
                    <p className="text-gray-600 mt-2">View previous sessions.</p>
                </Link>

            </div>

            <h2 className="text-2xl font-semibold mb-4">
                My Account
            </h2>

            <div className="grid md:grid-cols-3 gap-5">

                <Link to="/common/MyProfile"
                    className="bg-white p-6 rounded-lg shadow hover:shadow-lg">
                    <h3 className="text-xl font-semibold">My Profile</h3>
                    <p className="text-gray-600 mt-2">View and update your profile.</p>
                </Link>

                <Link to="/common/MySkills"
                    className="bg-white p-6 rounded-lg shadow hover:shadow-lg">
                    <h3 className="text-xl font-semibold">My Skills</h3>
                    <p className="text-gray-600 mt-2">View your skills and interests.</p>
                </Link>

                <Link to="/common/CreditsWallet"
                    className="bg-white p-6 rounded-lg shadow hover:shadow-lg">
                    <h3 className="text-xl font-semibold">Credits Wallet</h3>
                    <p className="text-gray-600 mt-2">Manage your learning credits.</p>
                </Link>

                <Link to="/common/MySessions"
                    className="bg-white p-6 rounded-lg shadow hover:shadow-lg">
                    <h3 className="text-xl font-semibold">My Sessions</h3>
                    <p className="text-gray-600 mt-2">View your learning sessions.</p>
                </Link>

                <Link to="/common/CareerGoals"
                    className="bg-white p-6 rounded-lg shadow hover:shadow-lg">
                    <h3 className="text-xl font-semibold">Career Goals</h3>
                    <p className="text-gray-600 mt-2">Manage your career goals.</p>
                </Link>

                <Link to="/common/SkillAssessment"
                    className="bg-white p-6 rounded-lg shadow hover:shadow-lg">
                    <h3 className="text-xl font-semibold">Skill Assessment</h3>
                    <p className="text-gray-600 mt-2">Assess your skills.</p>
                </Link>

            </div>

        </div>
    );
}

export default TeacherDashboard;