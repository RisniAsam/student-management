
const API_URL = "http://localhost:5000/api/students";

// GET - Ella students details-um edukkum
export const getStudents = async () => {
  const response = await fetch(API_URL);
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to fetch students");
  }

  return result.data;
};

// GET - Oru student-oda details edukkum
export const getStudent = async (id) => {
  const response = await fetch(`${API_URL}/${id}`);
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to fetch student");
  }

  return result.data;
};

// POST - Puthiya student-ah create pannum
export const createStudent = async (student) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student)
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to create student");
  }

  return result;
};

// PUT - Existing student details-ah update pannum
export const updateStudent = async (id, student) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student)
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to update student");
  }

  return result;
};

// DELETE - Student details-ah delete pannum
export const deleteStudent = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to delete student");
  }

  return result;
};
