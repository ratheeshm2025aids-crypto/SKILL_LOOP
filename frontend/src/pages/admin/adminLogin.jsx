import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
    const navigate=useNavigate();
    const[adminData,setadminData]=useState({
        email:"",
        password:""
    })
    function handleChange(e){
        setadminData({
            ...adminData,[e.target.name]:e.target.value
        })
    }
    function handleSubmit(e){
        e.preventDefault();
        if( adminData.email==="admin@skillloop.com" && adminData.password==="admin"){
            console.log("Admin login success")
            navigate("/admin/admindashboard")
        }else{
            console.log("Invalid credentials")
        }
    }
    return (   <div className="min-h-screen flex justify-center items-center">
      <div className="w-96 p-8 border rounded-lg">

        <h1 className="text-3xl font-bold text-center mb-2">SkillLoop</h1>
        <h2 className="text-xl text-center mb-6">Admin Login</h2>

        <form onSubmit={handleSubmit}>
          <label className="block mb-2">Admin Email Address</label>
          <input type="email" placeholder="Enter your email" name="email" value={adminData.email} onChange={handleChange}  className="w-full border p-2 rounded mb-4" />
         
          <label className="block mb-2">Password</label>
          <input type="password" placeholder="Enter your password" name="password"  value={adminData.password} onChange={handleChange}  className="w-full border p-2 rounded mb-4" />
         
          <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded mt-2">Admin Sign In</button>

         
        </form>

      </div>
    </div>
  );
}

export default AdminLogin;