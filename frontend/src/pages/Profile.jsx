function Profile() {
  return (
    <div>
      <h1>My Profile</h1>
      <form>
        <input type="text" placeholder="Full Name" />
        <input type="email" placeholder="Email" />
        <input type="text" placeholder="Department" />
        <input type="number" placeholder="Year of Study" />
        <textarea placeholder="About Me"></textarea>
        <button>Update Profile</button>
      </form>
    </div>
  )
}

export default Profile