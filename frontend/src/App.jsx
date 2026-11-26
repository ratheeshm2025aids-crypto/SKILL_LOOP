import { BrowserRouter, Routes, Route } from "react-router-dom"

import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import Profile from "./pages/Profile";
import MySkills from "./pages/MySkills";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/Register" element={<Register/>}/>
        <Route path="/AdminDashboard" element={<AdminDashboard/>}/>
        <Route path="/Profile" element={<Profile/>}/>
        <Route path="/MySkills" element={<MySkills/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App