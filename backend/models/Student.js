
import mongoose from "mongoose";

// Student details-la name, email, age, course eppadi irukkanum-nu define pannum
const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true
    },
    age: {
      type: Number,
      required: true,
      min: 1
    },
    course: {
      type: String,
      required: true,
      trim: true
    }
  },
  { timestamps: true }
);

// Student Schema-va use panni Student Model create pannum
const Student = mongoose.model("Student", studentSchema);

// Student Model-ah vera files-la use panna export pannum
export default Student;
