
const CustomerStats = () => {
  const stats = [
    {
      title: "Total Bookings",
      value: "08",
      description: "All your event bookings",
      icon: "▦",
    },
    {
      title: "Pending Bookings",
      value: "02",
      description: "Waiting for confirmation",
      icon: "◷",
    },
    {
      title: "Confirmed Events",
      value: "04",
      description: "Ready for preparation",
      icon: "✓",
    },
    {
      title: "Completed Events",
      value: "02",
      description: "Successfully completed",
      icon: "★",
    },
  ];

  return (
    <section className="customer-stats">
      {stats.map((stat) => (
        <div className="customer-stat-card" key={stat.title}>
          <div className="customer-stat-top">
            <span>{stat.title}</span>
            <span className="customer-stat-icon">{stat.icon}</span>
          </div>

          <h3>{stat.value}</h3>

          <p>{stat.description}</p>
        </div>
      ))}
    </section>
  );
};

export default CustomerStats;
