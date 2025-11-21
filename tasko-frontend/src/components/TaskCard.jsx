import React from 'react';
import RatingStars from './RatingStars';

function TaskCard({ task }) {
  return (
    <div className="task-card">
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      {task.reliability && <RatingStars rating={task.reliability} />}
      <p><strong>Team:</strong> {task.team || 'Solo'}</p>
    </div>
  );
}

export default TaskCard;