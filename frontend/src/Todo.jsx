
import { useState, useEffect } from 'react';
import axios from 'axios';

function Todo() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tasks, setTasks] = useState([]);
  const [editId, setEditId] = useState(null);

  // READ
  const fetchTasks = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/tasks');
      setTasks(response.data);
    } catch (error) {
      alert('Failed to fetch tasks');
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // CREATE
  const addTask = async () => {
    try {
      await axios.post('http://localhost:8080/api/tasks', {
        title: title,
        description: description,
        status: 'Pending'
      });

      alert('Task added successfully!');
      setTitle('');
      setDescription('');
      fetchTasks();

    } catch (error) {
      alert('Failed to add task');
    }
  };

  // UPDATE
  const updateTask = async () => {
    try {
      await axios.put(`http://localhost:8080/api/tasks/${editId}`, {
        title: title,
        description: description,
        status: 'Pending'
      });

      alert('Task updated successfully!');
      setTitle('');
      setDescription('');
      setEditId(null);
      fetchTasks();

    } catch (error) {
      alert('Failed to update task');
    }
  };

  // EDIT
  const editTask = (task) => {
    setTitle(task.title);
    setDescription(task.description);
    setEditId(task.id);
  };

  // DELETE
  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/tasks/${id}`);

      alert('Task deleted successfully!');
      fetchTasks();

    } catch (error) {
      alert('Failed to delete task');
    }
  };

  return (
    <div>
      <h1>My To-Do List</h1>

      <input
        type="text"
        placeholder="Enter task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="text"
        placeholder="Enter description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button onClick={editId ? updateTask : addTask}>
        {editId ? 'Update Task' : 'Add Task'}
      </button>

      <h2>My Tasks</h2>

      {tasks.map((task) => (
        <div key={task.id}>
          <h3>{task.title}</h3>
          <p>{task.description}</p>
          <p>Status: {task.status}</p>

          <button onClick={() => editTask(task)}>
            Edit
          </button>

          <button onClick={() => deleteTask(task.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Todo;
