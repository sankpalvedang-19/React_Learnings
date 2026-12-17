
import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { UserPlus, Trash2, Users } from "lucide-react";
import { MyStore } from "../context/AppContext";

function Students() {

  const {
    students,
    addStudent,
    deleteStudent,
    updateStudent,
  } = useContext(MyStore);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [editingStudent, setEditingStudent] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  );


  return (
    <div className="space-y-8">

      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Students
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage your students and their courses.
        </p>
      </div>

      {/* Add Student Form */}
      <form
        onSubmit={handleSubmit(addStudent)}
        className="rounded-xl border border-gray-200 bg-white p-6"
      >
        <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold text-gray-800">
          <UserPlus size={20} className="text-blue-600" />
          Add New Student
        </h2>

        <div className="grid gap-4 md:grid-cols-2">

          {/* Student Name */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Student Name
            </label>

            <input
              type="text"
              placeholder="Enter student name"
              {...register("name", {
                required: "Student name is required",
                minLength: {
                  value: 3,
                  message: "Name must contain at least 3 characters",
                },
              })}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            {errors.name && (
              <p className="mt-1 text-xs text-red-500">
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Course */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Course
            </label>

            <input
              type="text"
              placeholder="Enter course name"
              {...register("course", {
                required: "Course is required",
              })}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            {errors.course && (
              <p className="mt-1 text-xs text-red-500">
                {errors.course.message}
              </p>
            )}
          </div>

        </div>

        <button
          type="submit"
          className="mt-5 flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <UserPlus size={17} />
          {editingStudent ? "Update Student" : "Add Student"}
        </button>
        {editingStudent && (
          <button
            className="mt-5 flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            type="button"
            onClick={() => {
              setEditingStudent(null);
              reset();
            }}
          >
            Cancel
          </button>
        )}
      </form>

      {/* Student List */}
      <div className="rounded-xl border border-gray-200 bg-white p-6">

        <div className="mb-5 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-800">
            <Users size={20} className="text-blue-600" />
            Student List
          </h2>

          <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-600">
            {students.length} Students
          </span>
        </div>

        <div className="space-y-3">
          <input
            type="text"
            placeholder="Search students by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="mb-5 w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500"
          />
          {filteredStudents.map((student) => (

            <div
              key={student.id}
              className="flex items-center justify-between rounded-lg border border-gray-100 p-4 transition hover:bg-gray-50"
            >

              <div>
                <h3 className="font-semibold text-gray-800">
                  {student.name}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  {student.course}
                </p>
              </div>

              <button
                onClick={() => deleteStudent(student.id)}
                className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                aria-label={`Delete ${student.name}`}
              >
                <Trash2 size={18} />
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditingStudent(student);

                  reset({
                    name: student.name,
                    course: student.course,
                  });
                }}
                className="text-indigo-600 hover:text-indigo-800"
              >
                Edit
              </button>
            </div>
          ))}

          {filteredStudents.length === 0 && (
            <p className="py-8 text-center text-sm text-gray-400">
              {searchTerm
                ? "No matching students found."
                : "No students found. Add your first student!"}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Students;
