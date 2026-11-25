import { useState } from 'react';

function Login() {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="w-96 p-8 border rounded-lg">

        <h1 className="text-3xl font-bold text-center mb-2">SkillLoop</h1>
        <h2 className="text-xl text-center mb-6">Sign In</h2>

        <form>
          <label className="block mb-2">Email Address</label>
          <input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border p-2 rounded mb-4" />

          <label className="block mb-2">Password</label>
          <input type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border p-2 rounded mb-4" />

          <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded mt-2">Sign In</button>

          <p className="text-center mt-5">Don't have an account? Register</p>
        </form>

      </div>
    </div>
  )
}

export default Login