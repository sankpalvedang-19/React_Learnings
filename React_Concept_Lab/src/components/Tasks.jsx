import { useContext } from "react";
import { useForm } from "react-hook-form";
import { MyStore } from "../context/AppContext";

function Tasks() {
  const { tasks, addTask, deleteTask, toggleTask, handleStudentSubmit } =
    useContext(MyStore);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  function handleAddTask(data) {
    const newTask = {
      id: Date.now(),
      title: data.title,
      completed: false,
    };

    addTask(newTask);
    reset();
  }

  return (
    <div>
      <div className="max-w-3xl">
  <h1 className="mb-6 text-2xl font-bold text-gray-900">
    Tasks
  </h1>

  <form
    onSubmit={handleSubmit(handleStudentSubmit)}
    className="mb-8 flex gap-3"
  >
    <div className="flex-1">
      <input
        type="text"
        placeholder="Enter a task..."
        {...register("title", {
          required: "Task title is required",
          minLength: {
            value: 3,
            message: "Task must contain at least 3 characters",
          },
        })}
        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500"
      />

      {errors.title && (
        <p className="mt-1 text-sm text-red-500">
          {errors.title.message}
        </p>
      )}
    </div>

    <button
      type="submit"
      className="rounded-lg bg-indigo-600 px-5 py-3 font-medium text-white hover:bg-indigo-700"
    >
      Add Task
    </button>
  </form>

  <div className="space-y-3">
    {tasks.map((task) => (
      <div
        key={task.id}
        className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-4"
      >
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => toggleTask(task.id)}
          />

          <span
            className={
              task.completed
                ? "text-gray-400 line-through"
                : "text-gray-800"
            }
          >
            {task.title}
          </span>
        </div>

        <button
          onClick={() => deleteTask(task.id)}
          className="text-sm font-medium text-red-500 hover:text-red-700"
        >
          Delete
        </button>
      </div>
    ))}

    {tasks.length === 0 && (
      <p className="rounded-lg bg-white p-6 text-center text-gray-500">
        No tasks yet. Add your first task!
      </p>
    )}
  </div>
</div>
    </div>
  );
}

export default Tasks;