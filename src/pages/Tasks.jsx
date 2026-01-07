import { useEffect, useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskTable from "../components/TaskTable";

import {getTasks,createTask,updateTask,deleteTask}from  "../Services/api";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);

  const loadTasks = async () => {
    const res = await getTasks();
    setTasks(res.data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleSubmit = async (task) => {
    if (selectedTask) {
      await updateTask(selectedTask.id, task);
      setSelectedTask(null);
    } else {
      await createTask(task);
    }
    loadTasks();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      await deleteTask(id);
      loadTasks();
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Task Management</h2>

      <TaskForm onSubmit={handleSubmit} selectedTask={selectedTask} />

      <TaskTable
        tasks={tasks}
        onEdit={setSelectedTask}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default Tasks;
