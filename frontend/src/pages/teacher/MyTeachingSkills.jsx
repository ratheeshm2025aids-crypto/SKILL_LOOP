import { useEffect, useState } from "react";
import API from "../../components/api";

function MyTeachingSkills() {

    const [skills, setSkills] = useState([]);

    const [formData, setFormData] = useState({
        skillName: "",
        category: "",
        experienceLevel: "",
        description: "",
        teachingMode: ""
    });

    const token = localStorage.getItem("token");

    const fetchSkills = async () => {
        try {
            const response = await API.get("/skills/mySkills", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setSkills(response.data.skills);

        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    useEffect(() => {
        fetchSkills();
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await API.post("/skills/addSkill", formData, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            alert("Skill added successfully!");

            setFormData({
                skillName: "",
                category: "",
                experienceLevel: "",
                description: "",
                teachingMode: ""
            });

            fetchSkills();

        } catch (error) {
            console.log(error.response?.data || error.message);
            alert("Unable to add skill");
        }
    };

    const deleteSkill = async (id) => {
        try {
            await API.delete(`/skills/deleteSkill/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            alert("Skill deleted successfully");

            fetchSkills();

        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">

            <h1 className="text-3xl font-bold mb-6">
                My Teaching Skills
            </h1>

            <form
                onSubmit={handleSubmit}
                className="bg-white p-6 rounded-lg shadow-md max-w-xl"
            >

                <h2 className="text-xl font-semibold mb-4">
                    Add New Skill
                </h2>

                <label className="block mb-1">Skill Name</label>
                <input
                    type="text"
                    name="skillName"
                    value={formData.skillName}
                    onChange={handleChange}
                    placeholder="Enter skill name"
                    required
                    className="w-full border p-2 rounded mb-4"
                />

                <label className="block mb-1">Category</label>
                <input
                    type="text"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    placeholder="Enter category"
                    required
                    className="w-full border p-2 rounded mb-4"
                />

                <label className="block mb-1">Experience Level</label>
                <select
                    name="experienceLevel"
                    value={formData.experienceLevel}
                    onChange={handleChange}
                    required
                    className="w-full border p-2 rounded mb-4"
                >
                    <option value="">Select level</option>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                </select>

                <label className="block mb-1">Description</label>
                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Describe your skill"
                    className="w-full border p-2 rounded mb-4"
                />

                <label className="block mb-1">Teaching Mode</label>
                <select
                    name="teachingMode"
                    value={formData.teachingMode}
                    onChange={handleChange}
                    required
                    className="w-full border p-2 rounded mb-4"
                >
                    <option value="">Select mode</option>
                    <option value="Online">Online</option>
                    <option value="Offline">Offline</option>
                </select>

                <button
                    type="submit"
                    className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700"
                >
                    Add Skill
                </button>

            </form>

            <div className="mt-8">

                <h2 className="text-2xl font-semibold mb-4">
                    My Added Skills
                </h2>

                <div className="grid md:grid-cols-2 gap-4">

                    {skills.map((skill) => (

                        <div
                            key={skill._id}
                            className="bg-white p-5 rounded-lg shadow"
                        >

                            <h3 className="text-xl font-bold">
                                {skill.skillName}
                            </h3>

                            <p>Category: {skill.category}</p>
                            <p>Level: {skill.experienceLevel}</p>
                            <p>Mode: {skill.teachingMode}</p>
                            <p>{skill.description}</p>

                            <button
                                onClick={() => deleteSkill(skill._id)}
                                className="bg-red-600 text-white px-4 py-2 rounded mt-3"
                            >
                                Delete
                            </button>

                        </div>

                    ))}

                </div>

                {skills.length === 0 && (
                    <p className="text-gray-600">
                        You have not added any skills yet.
                    </p>
                )}

            </div>

        </div>
    );
}

export default MyTeachingSkills;