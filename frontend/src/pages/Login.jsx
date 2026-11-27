import { useState } from 'react';
import { loginschema } from '../components/formschema/loginschema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';

function Login() {
      const location=useLocation();
      const [logindata,setlogindata]=useState({
        email:"",
        password:""
      })
      function handleChange(e){
        setlogindata({...logindata,[e.target.name]:e.target.value})
      }

      const navigate= useNavigate();
     /*const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(loginschema)
});*/

       function onSubmit(ev) {
        ev.preventDefault();
       
    const registerdata=location.state;
     if(logindata.email===registerdata.email && logindata.password===registerdata.password)
       {
        console.log("If success");
        navigate("/admin/adminDashboard");
       }else{
        console.log("Invalid username or password");
       }
       console.log("Login Data",logindata)
       console.log("Register Data",registerdata)
       }
  //const [email, setEmail] = useState('');
  //const [password, setPassword] = useState('');

  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="w-96 p-8 border rounded-lg">

        <h1 className="text-3xl font-bold text-center mb-2">SkillLoop</h1>
        <h2 className="text-xl text-center mb-6">Sign In</h2>

        <form onSubmit={onSubmit}>
          <label className="block mb-2">Email Address</label>
          <input type="email" placeholder="Enter your email" name="email" value={logindata.email} onChange={handleChange}  className="w-full border p-2 rounded mb-4" />
         
          <label className="block mb-2">Password</label>
          <input type="password" placeholder="Enter your password" name="password"  value={logindata.password} onChange={handleChange}  className="w-full border p-2 rounded mb-4" />
         
          <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded mt-2">Sign In</button>

          <p className="text-center mt-5">Don't have an account? Register</p>
        </form>

      </div>
    </div>
  )
}

export default Login