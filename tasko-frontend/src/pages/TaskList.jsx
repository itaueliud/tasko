import React, { useEffect, useState } from 'react';
import api from '../api';
import TaskCard from '../components/TaskCard';

function TaskList() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    API.get('/tasks').then((res) => setTasks(res.data));
  }, []);

  return (
    <div>
      <h2>Tasks Near You</h2>
      {tasks.map((task, i) => (
        <TaskCard key={i} task={task} />
      ))}
    </div>
  );
}

export default TaskList;
