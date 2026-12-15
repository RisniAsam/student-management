
function StudentDetails({ student, onClose }) {
  if (!student) return null;

  return (
    <section className="details">
      <h2>Student Details</h2>

      <p><b>Name:</b> {student.name}</p>
      <p><b>Email:</b> {student.email}</p>
      <p><b>Age:</b> {student.age}</p>
      <p><b>Course:</b> {student.course}</p>

      <button onClick={onClose}>Close</button>
    </section>
  );
}

export default StudentDetails;
