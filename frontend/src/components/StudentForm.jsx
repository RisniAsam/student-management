function StudentForm({ form, setForm, onSubmit, editing, saving, onCancel }) {
  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  return (
    <form onSubmit={onSubmit} className="student-form">
      <h2>{editing ? "Update Student" : "Add Student"}</h2>

      <input
        name="name"
        placeholder="Student name"
        value={form.name}
        onChange={handleChange}
        required
      />

      <input
        name="email"
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        required
      />

      <input
        name="age"
        type="number"
        min="1"
        placeholder="Age"
        value={form.age}
        onChange={handleChange}
        required
      />

      <input
        name="course"
        placeholder="Course"
        value={form.course}
        onChange={handleChange}
        required
      />

      <button type="submit" disabled={saving}>
        {saving ? "Saving..." : editing ? "Update Student" : "Add Student"}
      </button>

      {editing && (
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  );
}

export default StudentForm;
