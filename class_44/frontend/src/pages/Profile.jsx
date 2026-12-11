import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import axios from "axios";
import toast from "react-hot-toast";

function Profile() {

    const navigate = useNavigate();

    const [user, setUser] = useState(null);

    const token = localStorage.getItem("token");

    const fetchdata = async () => {

        if (!token) {
            toast.error("Please login first!");
            navigate("/login");
            return;
        }

        try {

            const response = await axios.get(
                "http://localhost:3000/api/profile",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            console.log(response.data);

            setUser(response.data.user);

        } catch (error) {

            console.log(error);

            toast.error("Session expired! Please login again.");

            localStorage.removeItem("token");

            navigate("/login");

        }
    };



    function handleLogout() {
        localStorage.removeItem("token");
        toast.success("Logout sucessfull")
        navigate("/login")
        
    }

    useEffect(() => {
        fetchdata();
    }, []);


    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg text-center">

                <h1 className="text-3xl font-bold text-blue-600 mb-6">
                    Profile Page
                </h1>

                {user ? (
                    <div className="space-y-4">

                        <h2 className="text-xl font-semibold">
                            Welcome, {user.name}
                        </h2>

                        <p className="text-gray-600">
                            Email: {user.email}
                        </p>

                        <button
                            onClick={handleLogout}
                            className="w-full bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition"
                        >
                            Logout
                        </button>

                    </div>
                ) : (
                    <p className="text-gray-500">
                        Loading profile...
                    </p>
                )}

            </div>

        </div>
    );
}

export default Profile;
