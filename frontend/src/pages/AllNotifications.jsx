import { useEffect, useState } from "react";

import NotificationCard from "../components/NotificationCard";

import { fetchNotifications } from "../services/api";

function AllNotifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      const data = await fetchNotifications();

      setNotifications(data.notifications || []);
    } catch (error) {
      alert("API Error");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>All Notifications</h1>

      {notifications.map((item) => (
        <NotificationCard
          key={item.ID}
          notification={item}
        />
      ))}
    </div>
  );
}

export default AllNotifications;