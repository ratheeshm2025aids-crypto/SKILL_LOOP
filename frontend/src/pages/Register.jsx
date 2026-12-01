import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { registerschema } from "../components/formschema/registerschema.js";
import { zodResolver } from "@hookform/resolvers/zod";
import API from "../components/api.js";

function Register() {
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(registerschema)
    });

   /* function onSubmit(data) {
        console.log(data);
        console.log("RegistereD Role",data.role)
        alert("SkillLoop Registration Successful");
        navigate("/",{state:data});
    }*/
   const onSubmit=async(data)=>{
    console.log(data)
    try{
        const response=await API.post("/api/users/register",data)
        if(response.data.success===true){
            alert("Register success")
            navigate("/",{state:data})
        }
    }catch(error){
        console.log(error.response.data)
    }

   }

    return (
        <div className="min-h-screen flex justify-center items-center">
            <div className="w-96 p-8 border rounded-lg">

       <h1 className="text-3xl font-bold text-center mb-2">SkillLoop</h1>
        <h2 className="text-xl text-center mb-6">Create Account</h2>

        <form onSubmit={handleSubmit(onSubmit)}>

         <label>Name</label>
        <input type="text" required placeholder="Enter your name" {...register("name")} className="w-full border p-2 rounded mb-2"/>
        <p className="text-red-500">{errors.name?.message}</p>

        <label>Email</label>
        <input type="email" required placeholder="Enter your email" {...register("email")} className="w-full border p-2 rounded mb-2"/>
        <p className="text-red-500">{errors.email?.message}</p>

         <label>Password</label>
         <input type="password" required placeholder="Enter your password" {...register("password")} className="w-full border p-2 rounded mb-2"/>
        <p className="text-red-500">{errors.password?.message}</p>

        <label>Age</label>
        <input type="number" required placeholder="Enter your age" {...register("age")} className="w-full border p-2 rounded mb-2"/>
         <p className="text-red-500">{errors.age?.message}</p>

         <label>Select Role</label>
         <select className="w-full border p-2 rounded mb-2" required {...register("role")}
            defaultValue="">

                <option value="">Select your role</option>
                <option value="Teacher">Teacher</option>
                <option value="Learner">Learner</option>
                <option value="Both">Both-Teacher & Learner</option>
                
         </select>
         <p className="text-red-100">{errors.role?.message} </p>

         <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded mt-4">Register</button>

        <p className="text-center mt-4">
         Already have an account?
        <span onClick={() => navigate("/")} className="text-blue-600 cursor-pointer ml-1">Login</span>
        </p>

                </form>
            </div>
        </div>
    );
}

export default Register;