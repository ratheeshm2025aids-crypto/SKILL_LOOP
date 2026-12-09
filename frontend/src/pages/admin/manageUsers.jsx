import { useState } from "react"
import { useNavigate } from "react-router-dom"
import API from "../../components/api"
import { useEffect } from "react"

function ManageUsers() {
    const[userdata,setuserdata]=useState([])
     const navigate=useNavigate()
     useEffect(()=>{
      const getusers=async()=>{
      try{
        const token=localStorage.getItem("token")
        const response=await API.get("/api/users/getusersbyId",{
    headers: {
        Authorization: `Bearer ${token}`
    }})
    console.log(token)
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
        <>
        <div> Manage Users</div>
        <div>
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
        </>
    );
}

export default ManageUsers;