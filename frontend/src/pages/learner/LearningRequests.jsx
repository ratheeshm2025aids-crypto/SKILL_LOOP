import { useEffect, useState } from "react";
import API from "../../components/api";

function LearningRequests() {

    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchRequests = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get(
                "/teachingRequests/myLearningRequests",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setRequests(response.data.data);

        } catch (error) {
            console.log(
                error.response?.data || error.message
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    return (
        <div className="min-h-screen bg-gray-100 p-8">

            <div className="max-w-6xl mx-auto">

                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                    My Learning Requests
                </h1>

                <p className="text-gray-600 mb-6">
                    Track the teaching requests you have sent to teachers.
                </p>

                <div className="flex justify-end mb-5">
                    <button
                        onClick={fetchRequests}
                        className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
                    >
                        Refresh
                    </button>
                </div>

                {loading ? (
                    <p className="text-gray-600">
                        Loading requests...
                    </p>
                ) : requests.length === 0 ? (

                    <div className="bg-white p-8 rounded-lg shadow text-center">
                        <p className="text-gray-600">
                            You haven't sent any learning requests yet.
                        </p>
                    </div>

                ) : (

                    <div className="bg-white rounded-lg shadow overflow-x-auto">

                        <table className="w-full text-left">

                            <thead className="bg-gray-200">
                                <tr>
                                    <th className="p-4">S.No</th>
                                    <th className="p-4">Teacher</th>
                                    <th className="p-4">Skill</th>
                                    <th className="p-4">Category</th>
                                    <th className="p-4">Message</th>
                                    <th className="p-4">Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {requests.map((request, index) => (

                                    <tr
                                        key={request._id}
                                        className="border-b hover:bg-gray-50"
                                    >

                                        <td className="p-4">
                                            {index + 1}
                                        </td>

                                        <td className="p-4">
                                            {request.teacherId?.name || "Teacher unavailable"}
                                        </td>

                                        <td className="p-4">
                                            {request.skillId?.skillName || "Skill unavailable"}
                                        </td>

                                        <td className="p-4">
                                            {request.skillId?.category || "-"}
                                        </td>

                                        <td className="p-4">
                                            {request.message || "-"}
                                        </td>

                                        <td className="p-4">
                                            <span
                                                className={`px-3 py-1 rounded-full text-sm font-medium ${
                                                    request.status === "Accepted"
                                                        ? "bg-blue-100 text-blue-700"
                                                        : request.status === "Rejected"
                                                        ? "bg-red-100 text-red-700"
                                                        : "bg-yellow-100 text-yellow-700"
                                                }`}
                                            >
                                                {request.status}
                                            </span>
                                        </td>

                                    </tr>

                                ))}
                            </tbody>

                        </table>

                    </div>

                )}

            </div>

        </div>
    );
}

export default LearningRequests;