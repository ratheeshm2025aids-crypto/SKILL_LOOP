import { useState } from "react";
import API from "../../components/api";
import { useEffect } from "react";
function AdminDashboard() {
  const checkendpoint=async()=>{
    console.log("Button clicked")
    const response=await API.get("/api/get")
     console.log(response.data)
  }
 const[userdata,setuserdata]=useState([])
 useEffect(()=>{
  const getusers=async()=>{
  try{
    const response=await API.get("/api/users/getusers")
    if(response.data.success===true){
      setuserdata(response.data.data)
    }
    else{
      console.log(response.data.message)
    }
  }catch(error){
    console.log(error.response.data)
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
      <button>Manage Users</button>
      <h2>Skill Management</h2>
      <button>Manage Skills</button>
      <h2>Reports</h2>
      <button>View Reports</button>
    <button type="button" onClick={checkendpoint}>
                Test Backend
            </button>
            <table>
              <thead>
                <tr>
                <th>S.NO</th>
                <th>user_id</th>
                <th>Name</th>
                <th>email</th>
                <th>Age</th>
                </tr>
              </thead>
              <tbody>
                {userdata.map((user,index)=>(
                  <tr key={user._id}>
                    <td>{index+1}</td>
                    <td>{user._id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.age}</td>
                  </tr>
                ))}
              </tbody>
            </table>
    </div>
  )
}


export default AdminDashboard