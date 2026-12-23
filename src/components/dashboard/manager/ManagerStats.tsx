
"use client";

import { useEffect, useState } from "react";
import { getStoredPackages } from "@/data/cateringPackages";
import { getStoredBookings } from "@/data/managerBookings";

const ManagerStats = () => {
  const [stats, setStats] = useState([
    {
      title: "Total Packages",
      value: "0",
      description: "Your available catering packages",
      icon: "▦",
    },
    {
      title: "Total Bookings",
      value: "0",
      description: "All customer booking requests",
      icon: "◷",
    },
    {
      title: "Pending Requests",
      value: "0",
      description: "Waiting for your response",
      icon: "!",
    },
    {
      title: "Completed Events",
      value: "0",
      description: "Successfully completed events",
      icon: "✓",
    },
  ]);

  useEffect(() => {
    const updateStats = () => {
      const packages = getStoredPackages();
      const bookings = getStoredBookings();

      const pendingBookings = bookings.filter(
        (booking) => booking.status === "Pending"
      );

      const completedEvents = bookings.filter(
        (booking) =>
          booking.status === "Confirmed" &&
          booking.eventStatus === "Completed"
      );

      setStats([
        {
          title: "Total Packages",
          value: String(packages.length).padStart(2, "0"),
          description: "Your available catering packages",
          icon: "▦",
        },
        {
          title: "Total Bookings",
          value: String(bookings.length).padStart(2, "0"),
          description: "All customer booking requests",
          icon: "◷",
        },
        {
          title: "Pending Requests",
          value: String(pendingBookings.length).padStart(2, "0"),
          description: "Waiting for your response",
          icon: "!",
        },
        {
          title: "Completed Events",
          value: String(completedEvents.length).padStart(2, "0"),
          description: "Successfully completed events",
          icon: "✓",
        },
      ]);
    };

    updateStats();

window.addEventListener("caterpro-data-updated", updateStats);
window.addEventListener("storage", updateStats);

return () => {
  window.removeEventListener("caterpro-data-updated", updateStats);
  window.removeEventListener("storage", updateStats);
};
  }, []);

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
