function NotificationCard({ notification }) {
  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "10px",
        marginBottom: "10px",
        borderRadius: "8px",
      }}
    >
      <h3>{notification.Message}</h3>

      <p>Type: {notification.Type}</p>

      <p>{notification.Timestamp}</p>
    </div>
  );
}

export default NotificationCard;