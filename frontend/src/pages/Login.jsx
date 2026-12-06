import { useState } from 'react';
import {Link, useNavigate } from 'react-router-dom';
import API from '../components/api';
import {jwtDecode} from "jwt-decode"

function Login() {
      
      const [logindata,setlogindata]=useState({
        email:"",
        password:""
      })
      function handleChange(e){
        setlogindata({...logindata,[e.target.name]:e.target.value})
      }

      const navigate= useNavigate();
    
      //function onSubmit(ev) {
      const handleSubmit=async(e)=>{ 
      e.preventDefault();
       try{
        const response= await API.post("/api/auth/login",logindata)
        if(response.data.success===true){
           localStorage.setItem("token",response.data.token)
           const decode=jwtDecode(response.data.token)
           console.log(decode)
          alert("Login success")
           // navigate("/dashboard",{state:response.data.user})
           const user=response.data.user;
           if(decode.role==="Teacher"){
        navigate("/teacher/teacherDashboard",{state:user})
       }else if(decode.role==="Learner"){
        navigate("/learner/learnerDashboard",{state:user})
       }else if(decode.role==="Both"){
        navigate("/teacher/teacherDashboard",{state:user})
       }else{
        alert("Invalid user role")
       }
          
        }
       }catch(error){
        console.log(error.response.data)
       }
   /* const registerdata=location.state;
    console.log("Login received",registerdata?.role)
     if(logindata.email===registerdata.email && logindata.password===registerdata.password)
       {
        console.log("Login successful.");
       // navigate("/admin/adminDashboard");
       if(registerdata.role==="Teacher"){
        navigate("/teacher/teacherDashboard")
       }else if(registerdata.role==="Learner"){
        navigate("/learner/learnerDashboard")
       }else if(registerdata.role==="Both"){
        navigate("/teacher/teacherDashboard")
       }

       }else{
        console.log("Invalid username or password.");
       }
       console.log("Login Data",logindata)
       console.log("Register Data",registerdata)*/
       }
  //const [email, setEmail] = useState('');
  //const [password, setPassword] = useState('');
  

  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="w-96 p-8 border rounded-lg">

        <h1 className="text-3xl font-bold text-center mb-2">SkillLoop</h1>
        <h2 className="text-xl text-center mb-6">Sign In</h2>

        <form onSubmit={handleSubmit}>
          <label className="block mb-2">Email Address</label>
          <input type="email" placeholder="Enter your email" name="email" value={logindata.email} onChange={handleChange}  className="w-full border p-2 rounded mb-4" />
         
          <label className="block mb-2">Password</label>
          <input type="password" placeholder="Enter your password" name="password"  value={logindata.password} onChange={handleChange}  className="w-full border p-2 rounded mb-4" />
         
          <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded mt-2">Sign In</button>

          <p className="text-center mt-5">Don't have an account? 
          <Link to="/Register" className="text-blue-500 cursor-pointer">Register </Link></p>
        </form>
       <div className="text-center mt-5 border-t tp-4">
        <p className="mb-2">Are you an admin?</p>
        <button onClick={()=>navigate("/adminLogin")} className="text-blue-500 cursor-pointer">Admin Login</button>
       </div>
      </div>
    </div>
  )
}

export default Login