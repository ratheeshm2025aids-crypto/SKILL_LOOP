import { useEffect, useState } from "react";
import API from "../../components/api";

function Profile() {

    const [profile, setProfile] = useState({
        name: "",
        email: "",
        age: "",
        department: "",
        yearOfStudy: "",
        aboutMe: ""
    });

    const [message, setMessage] = useState("");
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState("");
    const [profilePhoto, setProfilePhoto] = useState("");

    const token = localStorage.getItem("token");

    const headers = {
        Authorization: `Bearer ${token}`
    };

    // Fetch profile details and existing photo
    useEffect(() => {

        const fetchProfile = async () => {
            try {
                const response = await API.get("/users/myprofile", {
                    headers
                });

                setProfile({
                    name: response.data.data.name || "",
                    email: response.data.data.email || "",
                    age: response.data.data.age ?? "",
                    department: response.data.data.department || "",
                    yearOfStudy: response.data.data.yearOfStudy ?? "",
                    aboutMe: response.data.data.aboutMe || ""
                });

            } catch (error) {
                console.log(error.response?.data || error.message);
            }
        };

        const fetchProfilePhoto = async () => {
            try {
                const response = await API.get("/users/get-profile-photo", {
                    headers
                });

                setProfilePhoto(response.data.imageUrl);

            } catch (error) {
                console.log("Profile photo not available yet");
            }
        };

        fetchProfile();
        fetchProfilePhoto();

    }, []);

    // Handle text input
    const handleChange = (e) => {
        setProfile({
            ...profile,
            [e.target.name]: e.target.value
        });
    };

    // Select image
    const handleImageChange = (e) => {

        const selectedFile = e.target.files[0];

        if (selectedFile) {
            setImage(selectedFile);
            setImagePreview(URL.createObjectURL(selectedFile));
        }
    };

    // Upload profile photo
    const handleUploadPhoto = async () => {

        if (!image) {
            setMessage("Please select a photo first.");
            return;
        }

        try {
            const formData = new FormData();

            formData.append("profilePhoto", image);

            const response = await API.post(
                "/users/upload-profile-photo",
                formData,
                {
                    headers
                }
            );

            // Fetch newly uploaded image URL
            const photoResponse = await API.get(
                "/users/get-profile-photo",
                { headers }
            );

            setProfilePhoto(photoResponse.data.imageUrl);
            setImage(null);
            setImagePreview("");

            setMessage("Profile photo uploaded successfully!");

        } catch (error) {
            console.log(error.response?.data || error.message);
            setMessage("Unable to upload profile photo.");
        }
    };

    // Update profile details
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await API.patch(
                "/users/updateduser",
                {
                    ...profile,
                    age: Number(profile.age),
                    yearOfStudy: profile.yearOfStudy
                        ? Number(profile.yearOfStudy)
                        : null
                },
                {
                    headers
                }
            );

            setProfile({
                ...profile,
                ...response.data.data
            });

            setMessage("Profile updated successfully!");

        } catch (error) {
            console.log(error.response?.data || error.message);
            setMessage("Unable to update profile.");
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">

            <div className="max-w-xl mx-auto bg-white p-8 rounded-lg shadow">

                <h1 className="text-3xl font-bold text-center mb-6">
                    My Profile
                </h1>

                {/* Profile Photo */}

                <div className="flex flex-col items-center mb-6">

                    <img
                        src={imagePreview || profilePhoto || "https://placehold.co/120x120?text=Profile"}
                        alt="Profile"
                        className="w-32 h-32 rounded-full object-cover border mb-4"
                    />

                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="mb-3"
                    />

                    <button
                        type="button"
                        onClick={handleUploadPhoto}
                        className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700"
                    >
                        Upload Photo
                    </button>

                </div>

                <form onSubmit={handleSubmit}>

                    <label className="block mb-2">Full Name</label>

                    <input
                        type="text"
                        name="name"
                        value={profile.name}
                        onChange={handleChange}
                        className="w-full border p-2 rounded mb-4"
                        required
                    />

                    <label className="block mb-2">Email</label>

                    <input
                        type="email"
                        name="email"
                        value={profile.email}
                        className="w-full border p-2 rounded mb-4 bg-gray-100"
                        readOnly
                    />

                    <label className="block mb-2">Age</label>

                    <input
                        type="number"
                        name="age"
                        value={profile.age}
                        onChange={handleChange}
                        className="w-full border p-2 rounded mb-4"
                        required
                    />

                    <label className="block mb-2">Department</label>

                    <input
                        type="text"
                        name="department"
                        value={profile.department}
                        onChange={handleChange}
                        className="w-full border p-2 rounded mb-4"
                    />

                    <label className="block mb-2">Year of Study</label>

                    <input
                        type="number"
                        name="yearOfStudy"
                        value={profile.yearOfStudy}
                        onChange={handleChange}
                        className="w-full border p-2 rounded mb-4"
                    />

                    <label className="block mb-2">About Me</label>

                    <textarea
                        name="aboutMe"
                        value={profile.aboutMe}
                        onChange={handleChange}
                        className="w-full border p-2 rounded mb-4"
                        rows="4"
                    />

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700"
                    >
                        Update Profile
                    </button>

                </form>

                {message && (
                    <p className="text-center mt-4 text-blue-600">
                        {message}
                    </p>
                )}

            </div>
        </div>
    );
}

export default Profile;