import React from 'react';

function StatsCard() {
  return (
    <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
      <div style={{ background: '#fff', padding: '10px', flex: 1 }}>
        <h4>Posts</h4>
        <p>42</p>
      </div>
      <div style={{ background: '#fff', padding: '10px', flex: 1 }}>
        <h4>Followers</h4>
        <p>128</p>
      </div>
      <div style={{ background: '#fff', padding: '10px', flex: 1 }}>
        <h4>Following</h4>
        <p>76</p>
      </div>
    </div>
  );
}

export default StatsCard;