import  { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import {
  setTasks,
  addTask as addTaskAction,
  deleteTask as deleteTaskAction,
  updateTaskStatus as updateTaskStatusAction,
} from "../features/task/taskSlice.js";

axios.defaults.withCredentials = true;

export default function Dashboard() {
  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.tasks.list);
  const user = useSelector((state) => state.user);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const API_BASE = "http://localhost:8080";

  // Load tasks when user logs in
  useEffect(() => {
    if (user?.id) {
      axios
        .get(`${API_BASE}/user/${user.id}/getAllTasks`)
        .then((res) => dispatch(setTasks(res.data)))
        .catch((err) => console.error(err));
    }
  }, [user, dispatch]);

  // Add Task
  const handleAddTask = () => {
    if (!title.trim()) return;
    const newTask = { title, description, state: "PENDING" };

    axios
      .post(`${API_BASE}/user/${user.id}/addTask`, newTask)
      .then((res) => {
        dispatch(addTaskAction(res.data));
        setTitle("");
        setDescription("");
      })
      .catch((err) => console.error(err));
  };

  // Delete Task
  const handleDeleteTask = (id) => {
    axios
      .delete(`${API_BASE}/tasks/${id}`)
      .then(() => dispatch(deleteTaskAction(id)))
      .catch((err) => console.error(err));
  };

  // Toggle Status
 const handleToggleStatus = (task) => {
  const newStatus = task.state === "PENDING" ? "DONE" : "PENDING";
  axios.patch(
    `${API_BASE}/tasks/${task.id}/status`,
    { newStatus }, // send as object
    {
      headers: { "Content-Type": "application/json" },
      withCredentials: true
    }
  )
  .then(() => {
    dispatch(updateTaskStatusAction({ taskId: task.id, status: newStatus }));
  })
  .catch((err) => console.error(err));
};



  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-xl p-6 mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">📋 Task Dashboard</h1>
        <span className="text-gray-600">Hi, {user?.username || "User"} 👋</span>
      </div>

      {/* Add Task */}
      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-xl p-6 mb-8">
        <h2 className="text-lg font-semibold mb-4 text-gray-700">Add New Task</h2>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task Title"
            className="flex-1 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Task Description"
            className="flex-1 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={handleAddTask}
            className="bg-blue-500 hover:bg-blue-600 text-white rounded-lg px-5 py-3 font-medium transition"
          >
            ➕ Add
          </button>
        </div>
      </div>

      {/* Task List */}
      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-4 text-gray-700">Your Tasks</h2>
        {tasks.length === 0 ? (
          <p className="text-gray-500">No tasks yet. Add one above! 🚀</p>
        ) : (
          <ul className="space-y-3">
            {tasks.map((task) => (
              <li
                key={task.id}
                className="flex flex-col sm:flex-row justify-between items-center bg-gray-50 p-4 rounded-lg border hover:shadow-sm transition"
              >
                <div>
                  <h3
                    className={`text-lg font-semibold ${
                      task.state === "DONE" ? "line-through text-green-600" : "text-gray-800"
                    }`}
                  >
                    {task.title}
                  </h3>
                  <p className="text-gray-500">{task.description}</p>
                  <span
                    className={`text-sm px-3 py-1 rounded-full mt-2 inline-block ${
                      task.state === "DONE"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {task.state}
                  </span>
                </div>

                <div className="flex gap-3 mt-3 sm:mt-0">
                  <button
                    onClick={() => handleToggleStatus(task)}
                    className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg transition"
                  >
                    🔄 Toggle
                  </button>
                  <button
                    onClick={() => handleDeleteTask(task.id)}
                    className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition"
                  >
                    🗑 Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
