import { createContext, useState } from "react";

export const MyStore = createContext();

const ContextProvider = ({ children }) => {
  const [students, setStudents] = useState([
    { id: 1, name: "Aarav Sharma", course: "React" },
    { id: 2, name: "Priya Patel", course: "JavaScript" },
    { id: 3, name: "Rohan Mehta", course: "Node.js" },
  ]);
  const [tasks, setTasks] = useState([]);

  function addStudent(newStudent) {
    setStudents((prevStudents) => [...prevStudents, newStudent]);
  }

  function updateStudent(updatedStudent) {
  setStudents((prevStudents) =>
    prevStudents.map((student) =>
      student.id === updatedStudent.id
        ? updatedStudent
        : student
    )
  );
}

  function deleteStudent(id) {
    setStudents((prevStudents) =>
      prevStudents.filter((student) => student.id !== id)
    );
  }

  function toggleTask(id) {
  setTasks((prevTasks) =>
    prevTasks.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    )
  );
}

function addTask(newTask) {
  setTasks((prevTasks) => [...prevTasks, newTask]);
}

function deleteTask(id) {
  setTasks((prevTasks) =>
    prevTasks.filter((task) => task.id !== id)
  );
}

  function handleStudentSubmit(data) {
  if (editingStudent) {
    updateStudent({
      id: editingStudent.id,
      name: data.name,
      course: data.course,
    });

    setEditingStudent(null);
  } else {
    const newStudent = {
      id: Date.now(),
      name: data.name,
      course: data.course,
    };

    addStudent(newStudent);
  }

  reset();
}

  return (
    <MyStore.Provider
  value={{
    students,
    addStudent,
    deleteStudent,
    updateStudent,
    tasks,
    addTask,
    deleteTask,
    toggleTask,
  }}
>
  {children}
</MyStore.Provider>
  );
};

export default ContextProvider;