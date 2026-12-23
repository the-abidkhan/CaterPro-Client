
"use client";

import { useEffect, useState } from "react";
import { getStoredBookings } from "@/data/managerBookings";

const CustomerStats = () => {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    confirmed: 0,
    completed: 0,
  });

  useEffect(() => {
    const updateStats = () => {
      const bookings = getStoredBookings().filter(
        (booking) => booking.customer === "Rahim Ahmed"
      );

      setStats({
        total: bookings.length,
        pending: bookings.filter(
          (booking) => booking.status === "Pending"
        ).length,
        confirmed: bookings.filter(
          (booking) =>
            booking.status === "Confirmed" &&
            booking.eventStatus !== "Completed"
        ).length,
        completed: bookings.filter(
          (booking) =>
            booking.status === "Confirmed" &&
            booking.eventStatus === "Completed"
        ).length,
      });
    };

    updateStats();

    window.addEventListener("caterpro-data-updated", updateStats);
    window.addEventListener("storage", updateStats);

    return () => {
      window.removeEventListener("caterpro-data-updated", updateStats);
      window.removeEventListener("storage", updateStats);
    };
  }, []);

  const statItems = [
    {
      title: "Total Bookings",
      value: stats.total,
      description: "All your event bookings",
      icon: "▦",
    },
    {
      title: "Pending Bookings",
      value: stats.pending,
      description: "Waiting for confirmation",
      icon: "◷",
    },
    {
      title: "Confirmed Events",
      value: stats.confirmed,
      description: "Ready for preparation",
      icon: "✓",
    },
    {
      title: "Completed Events",
      value: stats.completed,
      description: "Successfully completed",
      icon: "★",
    },
  ];

  return (
    <section className="customer-stats">
      {statItems.map((stat) => (
        <div className="customer-stat-card" key={stat.title}>
          <div className="customer-stat-top">
            <span>{stat.title}</span>
            <span className="customer-stat-icon">{stat.icon}</span>
          </div>

          <h3>{String(stat.value).padStart(2, "0")}</h3>

          <p>{stat.description}</p>
        </div>
      ))}
    </section>
  );
};

export default CustomerStats;
