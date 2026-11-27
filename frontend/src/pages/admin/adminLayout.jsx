import { Link, Outlet } from "react-router-dom";

function AdminLayout() {
    return (
        <>
        <h2> SkillLoop Admin</h2>
          <nav style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
            <div><Link to="/admin/adminDashboard">AdminDashboard</Link></div> 
            <div><Link to="/admin/manageCredits">Manage Credits</Link></div>
            <div><Link to="/admin/manageReports">Manage Reports</Link></div>
            <div><Link to="/admin/manageSessions">Manage Sessions</Link></div>
            <div><Link to="/admin/manageSkills">Manage Skills</Link></div>
            <div><Link to="/admin/manageUsers">Manage Users</Link></div>
            <div><Link to="/admin/verifySkills">Verify Skills</Link></div>
        </nav>
        <Outlet />
        </>
      );
}

export default AdminLayout;