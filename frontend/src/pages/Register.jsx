function Register() {
  return (
    <div>
      <h1>Create Account</h1>

      <form>
        <input type="text" placeholder="Full Name" />
        <input type="email" placeholder="Email Address" />
        <input type="password" placeholder="Password" />
        <input type="text" placeholder="Department" />
        <input type="number" placeholder="Year of Study" />

        <button type="submit">Register</button>
      </form>
    </div>
  )
}

export default Register