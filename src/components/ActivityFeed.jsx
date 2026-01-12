import React from 'react';

function ActivityFeed() {
  const activities = [
    'Posted a new article on React Hooks',
    'Commented on a Flutter thread',
    'Updated profile picture',
  ];

  return (
    <div style={{ background: '#fff', padding: '20px' }}>
      <h4>Recent Activity</h4>
      <ul>
        {activities.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default ActivityFeed;