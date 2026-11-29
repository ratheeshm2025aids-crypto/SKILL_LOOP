import API from "../../components/api";
function AdminDashboard() {
  const checkendpoint=async()=>{
    console.log("Button clicked")
    const response=await API.get("/api/get")
     console.log(response.data)
  }
  return (
    <div>
      <h1>Admin Dashboard</h1>
      <h3>Total Users: 100</h3>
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
    </div>
  )
}


export default AdminDashboard