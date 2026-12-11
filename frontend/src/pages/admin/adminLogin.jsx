import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../components/api";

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
    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
        //if( adminData.email==="admin@skillloop.com" && adminData.password==="admin"){
          const response = await API.post("/auth/adminLogin", adminData);
            if(response.data.success===true){
                if(response.data.user.role!=="admin"){
                    alert("Acess denied")
                    return;
                }
        localStorage.setItem("token", response.data.token);
            console.log("Admin login success")
            navigate("/admin/admindashboard")
        }
    }
        catch(error){
            console.log(error.response?.data || error.message)
        }}
    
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