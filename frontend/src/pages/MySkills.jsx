function MySkills() {
  return (
    <div>
      <h1>My Skills</h1>

      <h2>Skills I Can Teach</h2>
      <input type="text" placeholder="Enter Skill Name" />

      <select>
        <option>Select Proficiency</option>
        <option>Beginner</option>
        <option>Intermediate</option>
        <option>Advanced</option>
      </select>

      <button>Add Teaching Skill</button>

      <h2>Skills I Want to Learn</h2>
      <input type="text" placeholder="Enter Skill Name" />

      <button>Add Learning Skill</button>
    </div>
  )
}

export default MySkills