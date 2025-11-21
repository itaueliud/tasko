import React from 'react';
import './Dashboard.css';

function Dashboard() {
  const user = {
    name: 'John Doe',
    accessed: 5,
    contested: 12,
    earnings: 500,
  };

  const tasks = [
    { title: 'Ship Supplinks', assigned: 'Jary' },
    { title: 'Affty Ogoeka', assigned: 'Jary', reliability: true },
    { title: 'Reper Laptop', assigned: 'Lyan Team' },
  ];

  return (
    <div className="dashboard-wrapper">
      <header className="dashboard-header">
        <h1>Welcome back, {user.name}</h1>
        <p className="dashboard-subtitle">Your task activity and earnings overview</p>
      </header>

      <section className="dashboard-actions">
        <button>📌 Post a Task</button>
        <button>📍 Find Tasks Near You</button>
        <button>🎓 Earn & Learn</button>
      </section>

      <section className="dashboard-stats">
        <div className="stat-card">
          <h4>Accessed</h4>
          <p>{user.accessed}</p>
        </div>
        <div className="stat-card">
          <h4>Contested</h4>
          <p>{user.contested}</p>
        </div>
        <div className="stat-card">
          <h4>Earnings</h4>
          <p>Kshs {user.earnings}</p>
        </div>
      </section>

      <section className="dashboard-tasks">
        <h2>My Tasks</h2>
        <div className="task-grid">
          {tasks.map((task, i) => (
            <div key={i} className="task-card">
              <h3>{task.title}</h3>
              <p>Assigned to: {task.assigned}</p>
              {task.reliability && <span className="badge reliability">⭐ Reliability Star</span>}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;