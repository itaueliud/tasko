import React from 'react';
import './Profile.css';

function Profile() {
  const user = {
    name: 'John Doe',
    email: 'john.doe@tasko.com',
    reliability: 4,
    tasksCompleted: 12,
    earnings: 500,
    avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=00d084&color=fff&size=128'
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <img src={user.avatar} alt="User Avatar" className="profile-avatar" />
        <h2>{user.name}</h2>
        <p className="profile-email">{user.email}</p>
        <div className="profile-score">
          <span>Reliability Score:</span>
          <div className="stars">
            {Array.from({ length: 5 }, (_, i) => (
              <span key={i}>{i < user.reliability ? '⭐' : '☆'}</span>
            ))}
          </div>
        </div>
        <div className="profile-stats">
          <div>
            <h4>Tasks Completed</h4>
            <p>{user.tasksCompleted}</p>
          </div>
          <div>
            <h4>Total Earnings</h4>
            <p>Kshs {user.earnings}</p>
          </div>
        </div>
        <button className="profile-edit">Edit Profile</button>
      </div>
    </div>
  );
}

export default Profile;