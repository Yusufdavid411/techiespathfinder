import React from 'react';
import UserNavbar from '../components/UserNavbar';

const UserLayout = ({ children }) => {
  return (
    <div className="user-layout">
      <UserNavbar />
      <main className="main-content">
        {children}
      </main>
    </div>
  );
};

export default UserLayout;