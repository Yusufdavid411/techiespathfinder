import React, { useState } from 'react';

const Settings = () => {
  const [notifications, setNotifications] = useState(true);
  const [emailUpdates, setEmailUpdates] = useState(false);

  return (
    <section className="settings-page">
      <h1>Settings</h1>
      <div className="settings-card">
        <h2>Account Settings</h2>
        <label>
          <input
            type="checkbox"
            checked={notifications}
            onChange={(e) => setNotifications(e.target.checked)}
          />
          Enable Notifications
        </label>
        <label>
          <input
            type="checkbox"
            checked={emailUpdates}
            onChange={(e) => setEmailUpdates(e.target.checked)}
          />
          Receive Email Updates
        </label>
      </div>
      <div className="settings-card">
        <h2>Appearance</h2>
        <p>Dark mode toggle is in the navbar.</p>
      </div>
    </section>
  );
};

export default Settings;