import React, { useState } from 'react';
import API from '../api';
import './PostTask.css';

function PostTask() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/tasks', { title, description });
      alert('Task posted successfully!');
      setTitle('');
      setDescription('');
    } catch {
      alert('Error posting task');
    }
  };

  return (
    <div className="post-task-container">
      <div className="post-task-box">
        <h2>Post a Task</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <textarea
            placeholder="Task Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
}

export default PostTask;