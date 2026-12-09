import { useState } from "react";
import API from "../../components/api";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
function AdminDashboard() {
  const checkendpoint=async()=>{
    console.log("Button clicked")
    const response=await API.get("/api/get")
     console.log(response.data)
  }
  const[userdata,setuserdata]=useState([])
       const navigate=useNavigate()
       useEffect(()=>{
        const getusers=async()=>{
        try{
          const token = localStorage.getItem("token");
          const response=await API.get("/api/users/getusersbyId",{
              headers: {
                    Authorization: `Bearer ${token}`
                }
          })
          if(response.data.success===true){
            setuserdata(response.data.data)
          }
          else{
            console.log(response.data.message)
          }
        }catch(error){
          console.log(error.response?.data || error.message) 
        }}
        getusers();
       },[])

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <h3>Total Users:{userdata.length}</h3>
      <h3>Total Skills: 25</h3>
      <h3>Learning Sessions: 75</h3>
      <h3>Pending Reports: 5</h3>
      <h2>User Management</h2>
      <button onClick={()=>navigate("/admin/manageUsers")}>Manage Users</button>
      <h2>Skill Management</h2>
      <button>Manage Skills</button>
      <h2>Reports</h2>
      <button>View Reports</button>
    <button type="button" onClick={checkendpoint}>
                Test Backend
            </button>
            </div>
  )
}


export default AdminDashboard