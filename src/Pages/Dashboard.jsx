import React from 'react';
import ProfileCard from '../components/ProfileCard';
import StatsCard from '../components/StatsCard';
import ActivityFeed from '../components/ActivityFeed';

function Dashboard() {
  return (
    <>
      <ProfileCard />
      <StatsCard />
      <ActivityFeed />
    </>
  );
}

export default Dashboard;