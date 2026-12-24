
"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

interface Booking {
  id: string;
  status: string;
  eventStatus?: string;
}

interface BookingResponse {
  success: boolean;
  message: string;
  data: Booking[];
}

const CustomerStats = () => {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    confirmed: 0,
    completed: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_SERVER_URL}/api/customer/bookings`,
          { credentials: "include" }
        );

        const result: BookingResponse = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Failed to load bookings");
        }

        const bookings = result.data;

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
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "Could not load booking stats"
        );
      }
    };

    fetchStats();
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
