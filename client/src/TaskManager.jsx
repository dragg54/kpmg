
import { useState } from "react";
import { useFetch, useCreate, useUpdate, useDelete } from "./hooks";

function TaskManager() {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("low");

  const { data: tasks = [], isLoading } = useFetch(
    ["tasks"],
    "/tasks"
  );

  const createTask = useCreate("/tasks", ["tasks"]);
  const updateTask = useUpdate("/tasks", ["tasks"]);
  const deleteTask = useDelete("/tasks", ["tasks"]);

  // Create task
  const addTask = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    await createTask.mutateAsync({
      title,
      priority,
      status: "pending"
    });

    setTitle("");
    setPriority("low");
  };

  // Complete task
  const completeTask = async (id) => {
    await updateTask.mutateAsync({
      id,
      data: { status: "completed" }
    });
  };

  // Delete task
  const removeTask = async (id) => {
    await deleteTask.mutateAsync(id);
  };

  if (isLoading) return <p>Loading tasks...</p>;

  return (
    <div>
      <h2>Task Manager</h2>

      <form onSubmit={addTask}>
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <button type="submit" disabled={createTask.isPending}>
          {createTask.isPending ? "Adding..." : "Add Task"}
        </button>
      </form>

      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            <strong>{task.title}</strong> |
            {task.status} |
            {task.priority}

            {task.status !== "completed" && (
              <button onClick={() => completeTask(task.id)}>
                Complete
              </button>
            )}

            <button onClick={() => removeTask(task.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskManager;
