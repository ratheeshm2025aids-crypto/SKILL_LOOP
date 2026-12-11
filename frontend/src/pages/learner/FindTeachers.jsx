import { useEffect, useState } from "react";
import API from "../../components/api";

function FindTeachers() {
    const [teachers, setTeachers] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchTeachers = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get("/skills/allSkills", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            console.log("AVAILABLE SKILLS:", response.data);

            setTeachers(response.data.data || []);
        } catch (error) {
            console.log(
                "FETCH TEACHERS ERROR:",
                error.response?.data || error.message
            );
        } finally {
            setLoading(false);
        }
    };

    const sendRequest = async (skillId) => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.post(
                "/teachingRequests/send",
                {
                    skillId: skillId,
                    message: "I am interested in learning this skill."
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            console.log("REQUEST CREATED:", response.data);

            alert(response.data.message);

        } catch (error) {
            console.log(
                "REQUEST ERROR:",
                error.response?.data || error.message
            );

            alert(
                error.response?.data?.message ||
                "Unable to send request"
            );
        }
    };

    useEffect(() => {
        fetchTeachers();
    }, []);

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-6xl mx-auto">

                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                    Find Teachers
                </h1>

                <p className="text-gray-600 mb-8">
                    Discover students who can teach you new skills.
                </p>

                {loading ? (
                    <p>Loading available teachers...</p>
                ) : teachers.length === 0 ? (
                    <div className="bg-white p-8 rounded-lg shadow text-center">
                        No teachers or skills available currently.
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

                        {teachers.map((skill) => (
                            <div
                                key={skill._id}
                                className="bg-white p-6 rounded-lg shadow"
                            >
                                <h2 className="text-xl font-bold mb-3">
                                    {skill.skillName}
                                </h2>

                                <p className="text-gray-600 mb-2">
                                    Teacher: {skill.userId?.name || "Student"}
                                </p>

                                <p className="text-gray-600 mb-2">
                                    Category: {skill.category}
                                </p>

                                <p className="text-gray-600 mb-2">
                                    Experience: {skill.experienceLevel}
                                </p>

                                <p className="text-gray-600 mb-4">
                                    {skill.description}
                                </p>

                                <button
                                    onClick={() => sendRequest(skill._id)}
                                    className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                                >
                                    Send Request
                                </button>
                            </div>
                        ))}

                    </div>
                )}

            </div>
        </div>
    );
}

export default FindTeachers;