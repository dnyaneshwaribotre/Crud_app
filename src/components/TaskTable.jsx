import { useState } from "react";
import TaskTable from "./TaskTable";

const TasksPage = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Learn React", status: "Pending" },
    { id: 2, title: "Build CRUD App", status: "In Progress" },
    { id: 3, title: "Practice JavaScript", status: "Completed" },
    { id: 4, title: "Read React Docs", status: "Pending" },
    { id: 5, title: "Write Unit Tests", status: "In Progress" },
  ]);

  const handleEdit = (task) => {
    alert("Edit Task: " + task.title);
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="container mt-4">
      <h2>Task List</h2>
      <TaskTable tasks={tasks} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
};

export default TasksPage;
