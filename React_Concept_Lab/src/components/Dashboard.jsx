import { useContext } from "react";
import { MyStore } from "../context/AppContext";

function Dashboard() {
  const { students, tasks } = useContext(MyStore);

  const completedTasks = tasks.filter(
  (task) => task.completed
).length;

const pendingTasks = tasks.filter(
  (task) => !task.completed
).length;

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">

  <div className="rounded-xl border bg-white p-6">
    <p className="text-sm text-gray-500">Total Students</p>
    <h2 className="mt-2 text-3xl font-bold">{students.length}</h2>
  </div>

  <div className="rounded-xl border bg-white p-6">
    <p className="text-sm text-gray-500">Total Tasks</p>
    <h2 className="mt-2 text-3xl font-bold">{tasks.length}</h2>
  </div>

  <div className="rounded-xl border bg-white p-6">
    <p className="text-sm text-gray-500">Completed Tasks</p>
    <h2 className="mt-2 text-3xl font-bold text-green-600">
      {completedTasks}
    </h2>
  </div>

  <div className="rounded-xl border bg-white p-6">
    <p className="text-sm text-gray-500">Pending Tasks</p>
    <h2 className="mt-2 text-3xl font-bold text-orange-500">
      {pendingTasks}
    </h2>
  </div>

</div>
  );
}

export default Dashboard;