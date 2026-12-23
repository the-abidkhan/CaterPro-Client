
const ManagerStats = () => {
  const stats = [
    {
      title: "Total Packages",
      value: "08",
      description: "Your available catering packages",
      icon: "▦",
    },
    {
      title: "Total Bookings",
      value: "24",
      description: "All customer booking requests",
      icon: "◷",
    },
    {
      title: "Pending Requests",
      value: "05",
      description: "Waiting for your response",
      icon: "!",
    },
    {
      title: "Completed Events",
      value: "12",
      description: "Successfully completed events",
      icon: "✓",
    },
  ];

  return (
    <section className="customer-stats manager-stats">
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

export default ManagerStats;
