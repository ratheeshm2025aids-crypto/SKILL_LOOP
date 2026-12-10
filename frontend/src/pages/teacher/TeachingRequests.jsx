import { useEffect, useState } from "react";
import API from "../../components/api";

function TeachingRequests() {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    const token = localStorage.getItem("token");

    const headers = {
        Authorization: `Bearer ${token}`
    };

    // Fetch teaching requests
    const fetchRequests = async () => {
        try {
            const response = await API.get("/teachingRequests/myRequests", {
                headers
            });

            setRequests(response.data.data || []);
        } catch (error) {
            console.log(error.response?.data || error.message);
            setMessage("Unable to load teaching requests.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    // Accept or reject a request
    const handleStatusUpdate = async (requestId, status) => {
        try {
            const response = await API.patch(
                `/teachingRequests/updateStatus/${requestId}`,
                { status },
                { headers }
            );

            setRequests((previousRequests) =>
                previousRequests.map((request) =>
                    request._id === requestId
                        ? { ...request, status: response.data.data.status }
                        : request
                )
            );

            setMessage(`Request ${status.toLowerCase()} successfully!`);
        } catch (error) {
            console.log(error.response?.data || error.message);
            setMessage("Unable to update request status.");
        }
    };

    if (loading) {
        return <p className="p-6">Loading teaching requests...</p>;
    }

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="max-w-5xl mx-auto">

                <h1 className="text-3xl font-bold mb-6">
                    Teaching Requests
                </h1>

                {message && (
                    <p className="mb-4 text-blue-700">{message}</p>
                )}

                {requests.length === 0 ? (
                    <p className="bg-white p-6 rounded-lg shadow">
                        No teaching requests received yet.
                    </p>
                ) : (
                    <div className="grid gap-5">
                        {requests.map((request) => (
                            <div
                                key={request._id}
                                className="bg-white p-6 rounded-lg shadow"
                            >
                                <h2 className="text-xl font-semibold mb-2">
                                    {request.skillId?.skillName || "Skill"}
                                </h2>

                                <p>
                                    <strong>Category:</strong>{" "}
                                    {request.skillId?.category || "N/A"}
                                </p>

                                <p>
                                    <strong>Learner:</strong>{" "}
                                    {request.learnerId?.name || "Unknown"}
                                </p>

                                <p>
                                    <strong>Email:</strong>{" "}
                                    {request.learnerId?.email || "N/A"}
                                </p>

                                <p className="mt-2">
                                    <strong>Message:</strong>{" "}
                                    {request.message || "No message provided"}
                                </p>

                                <p className="mt-3">
                                    <strong>Status:</strong>{" "}
                                    <span className="font-semibold">
                                        {request.status}
                                    </span>
                                </p>

                                {request.status === "Pending" && (
                                    <div className="flex gap-3 mt-4">
                                        <button
                                            onClick={() =>
                                                handleStatusUpdate(
                                                    request._id,
                                                    "Accepted"
                                                )
                                            }
                                            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                                        >
                                            Accept
                                        </button>

                                        <button
                                            onClick={() =>
                                                handleStatusUpdate(
                                                    request._id,
                                                    "Rejected"
                                                )
                                            }
                                            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                                        >
                                            Reject
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}

            </div>
        </div>
    );
}

export default TeachingRequests;