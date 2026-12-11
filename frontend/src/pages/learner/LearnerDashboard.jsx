import { Link } from "react-router-dom";

function LearnerDashboard() {

    return (
        <div className="min-h-screen bg-gray-100 p-8">

            <h1 className="text-3xl font-bold mb-2">
                Welcome to SkillLoop!
            </h1>

            <h2 className="text-xl mb-8">
                Learner Dashboard
            </h2>

            <div className="grid md:grid-cols-3 gap-5">

                {/* Find Teachers */}
                <Link
                    to="/learner/FindTeachers"
                    className="bg-white p-6 rounded-lg shadow hover:shadow-lg"
                >
                    <h3 className="text-xl font-semibold">
                        Find Teachers
                    </h3>
                    <p className="text-gray-600 mt-2">
                        Discover students who can teach you.
                    </p>
                </Link>

                {/* Learning Requests */}
                <Link
                    to="/learner/LearningRequests"
                    className="bg-white p-6 rounded-lg shadow hover:shadow-lg"
                >
                    <h3 className="text-xl font-semibold">
                        My Learning Requests
                    </h3>
                    <p className="text-gray-600 mt-2">
                        Track your sent requests and their status.
                    </p>
                </Link>

                {/* Learning Progress */}
                <Link
                    to="/learner/LearningProgress"
                    className="bg-white p-6 rounded-lg shadow hover:shadow-lg"
                >
                    <h3 className="text-xl font-semibold">
                        Learning Progress
                    </h3>
                    <p className="text-gray-600 mt-2">
                        Track your learning progress.
                    </p>
                </Link>

            </div>

        </div>
    );
}

export default LearnerDashboard;