
"use client";

import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import styles from "./ManagerStats.module.css";

type StatusItem = {
  status: string;
  count: number;
};

type PopularPackage = {
  package: string;
  totalBookings: number;
};

type DashboardStats = {
  packages: {
    total: number;
    active: number;
    inactive: number;
  };
  bookings: {
    total: number;
    pending: number;
    confirmed: number;
    completed: number;
    completedAwaitingPayment: number;
    statusDistribution: StatusItem[];
  };
  revenue: {
    totalPaid: number;
    currentMonth: number;
  };
  popularPackages: PopularPackage[];
};

type DashboardResponse = {
  success: boolean;
  message: string;
  data: DashboardStats;
};

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

const formatCurrency = (amount: number) => {
  return `৳${Number(amount || 0).toLocaleString("en-BD")}`;
};

const ManagerStats = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchStats = useCallback(async () => {
    try {
      setLoading(true);

      if (!API_URL) {
        throw new Error("Server URL is not configured");
      }

      const response = await fetch(
        `${API_URL}/api/manager/dashboard`,
        {
          credentials: "include",
          cache: "no-store",
        }
      );

      const result: DashboardResponse = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to load dashboard statistics"
        );
      }

      setStats(result.data);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to load dashboard statistics"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  if (loading) {
    return (
      <div className={styles.loading}>
        Loading dashboard analytics...
      </div>
    );
  }

  if (!stats) {
    return (
      <div className={styles.error}>
        <p>Unable to load dashboard statistics.</p>

        <button type="button" onClick={fetchStats}>
          Try Again
        </button>
      </div>
    );
  }

  const statCards = [
    {
      title: "Total Packages",
      value: stats.packages.total,
      description: "All your catering packages",
      icon: "▦",
    },
    {
      title: "Active Packages",
      value: stats.packages.active,
      description: "Currently available packages",
      icon: "✓",
    },
    {
      title: "Inactive Packages",
      value: stats.packages.inactive,
      description: "Currently unavailable packages",
      icon: "−",
    },
    {
      title: "Total Bookings",
      value: stats.bookings.total,
      description: "All customer booking requests",
      icon: "◷",
    },
    {
      title: "Pending Requests",
      value: stats.bookings.pending,
      description: "Waiting for your response",
      icon: "!",
    },
    {
      title: "Confirmed Bookings",
      value: stats.bookings.confirmed,
      description: "Bookings accepted by you",
      icon: "✓",
    },
    {
      title: "Completed Events",
      value: stats.bookings.completed,
      description: "Successfully completed events",
      icon: "★",
    },
  ];

  const totalStatusCount = (
    stats.bookings.statusDistribution || []
  ).reduce((total, item) => total + item.count, 0);

  return (
    <div className={styles.analyticsContainer}>
      <section className="customer-stats manager-stats">
        {statCards.map((stat) => (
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

      <section className={styles.revenueGrid}>
        <div className={styles.revenueCard}>
          <span>Total Paid Revenue</span>
          <h3>{formatCurrency(stats.revenue.totalPaid)}</h3>
          <p>Revenue from completed payments</p>
        </div>

        <div className={styles.revenueCard}>
          <span>This Month's Revenue</span>
          <h3>{formatCurrency(stats.revenue.currentMonth)}</h3>
          <p>Paid revenue during the current month</p>
        </div>

        <div className={styles.revenueCard}>
          <span>Awaiting Payment</span>
          <h3>{stats.bookings.completedAwaitingPayment}</h3>
          <p>Completed events with unpaid bookings</p>
        </div>
      </section>

      <section className={styles.analyticsGrid}>
        <div className={styles.analyticsCard}>
          <div className={styles.sectionHeading}>
            <h3>Booking Status</h3>
            <p>Overview of your booking requests</p>
          </div>

          {stats.bookings.statusDistribution.length === 0 ? (
            <p className={styles.empty}>
              No booking data available.
            </p>
          ) : (
            <div className={styles.statusList}>
              {stats.bookings.statusDistribution.map((item) => {
                const percentage =
                  totalStatusCount > 0
                    ? (item.count / totalStatusCount) * 100
                    : 0;

                return (
                  <div className={styles.statusItem} key={item.status}>
                    <div className={styles.statusInfo}>
                      <span>{item.status}</span>
                      <strong>{item.count}</strong>
                    </div>

                    <div className={styles.progressTrack}>
                      <div
                        className={styles.progressBar}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className={styles.analyticsCard}>
          <div className={styles.sectionHeading}>
            <h3>Popular Packages</h3>
            <p>Your top 5 packages by bookings</p>
          </div>

          {stats.popularPackages.length === 0 ? (
            <p className={styles.empty}>
              No package booking data available.
            </p>
          ) : (
            <div className={styles.popularList}>
              {stats.popularPackages.map((item, index) => (
                <div className={styles.popularItem} key={item.package}>
                  <div className={styles.popularRank}>
                    {index + 1}
                  </div>

                  <div className={styles.popularDetails}>
                    <strong>{item.package}</strong>
                    <span>{item.totalBookings} bookings</span>
                  </div>

                  <strong className={styles.popularCount}>
                    {item.totalBookings}
                  </strong>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ManagerStats;
