
"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

interface DashboardStats {
  users: {
    total: number;
    customers: number;
    managers: number;
    admins: number;
  };
  bookings: {
    total: number;
    pending: number;
    confirmed: number;
    completed: number;
    completedAwaitingPayment: number;
    statusDistribution: {
      status: string;
      count: number;
    }[];
  };
  packages: {
    active: number;
    inactive: number;
    total: number;
  };
  revenue: {
    totalPaid: number;
    totalPending: number;
    currentMonth: number;
  };
  popularPackages: {
    package: string;
    totalBookings: number;
    totalBookingValue: number;
  }[];
}

const AdminStats = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_SERVER_URL}/api/admin/dashboard`,
          {
            credentials: "include",
            cache: "no-store",
          }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Failed to load dashboard");
        }

        setStats(result.data);
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Could not load dashboard statistics"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const formatMoney = (amount: number) =>
    `৳${amount.toLocaleString("en-BD")}`;

  if (loading) {
    return <p className="py-10 text-center">Loading dashboard...</p>;
  }

  if (!stats) {
    return (
      <p className="py-10 text-center">
        Dashboard statistics could not be loaded.
      </p>
    );
  }

  const cards = [
    { title: "Total Customers", value: stats.users.customers },
    { title: "Total Managers", value: stats.users.managers },
    { title: "Total Packages", value: stats.packages.total },
    { title: "Total Bookings", value: stats.bookings.total },
    { title: "Pending Bookings", value: stats.bookings.pending },
    { title: "Confirmed Bookings", value: stats.bookings.confirmed },
    { title: "Completed Events", value: stats.bookings.completed },
    {
      title: "Completed Awaiting Payment",
      value: stats.bookings.completedAwaitingPayment,
    },
    { title: "Active Packages", value: stats.packages.active },
    { title: "Total Revenue", value: formatMoney(stats.revenue.totalPaid) },
    {
      title: "Pending Revenue",
      value: formatMoney(stats.revenue.totalPending),
    },
    {
      title: "This Month Revenue",
      value: formatMoney(stats.revenue.currentMonth),
    },
  ];

  return (
    <section>
      <h2 className="mb-6 text-2xl font-bold text-[#173D32]">
        Platform Overview
      </h2>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.title}
            className="rounded-xl border border-[#e8e3d9] bg-white p-6 shadow-sm"
          >
            <p className="text-sm text-gray-500">{card.title}</p>
            <h3 className="mt-3 text-2xl font-bold text-[#173D32]">
              {card.value}
            </h3>
          </div>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-[#e8e3d9] bg-white p-6">
          <h3 className="mb-5 text-lg font-bold text-[#173D32]">
            Booking Status Distribution
          </h3>

          {stats.bookings.statusDistribution.length === 0 ? (
            <p className="text-sm text-gray-500">No booking data available.</p>
          ) : (
            <div className="space-y-4">
              {stats.bookings.statusDistribution.map((item) => (
                <div key={item.status}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span>{item.status}</span>
                    <span className="font-semibold">{item.count}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className="h-full rounded-full bg-[#173D32]"
                      style={{
                        width: `${
                          stats.bookings.total > 0
                            ? (item.count / stats.bookings.total) * 100
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-xl border border-[#e8e3d9] bg-white p-6">
          <h3 className="mb-5 text-lg font-bold text-[#173D32]">
            Popular Packages
          </h3>

          {stats.popularPackages.length === 0 ? (
            <p className="text-sm text-gray-500">
              No package booking data available.
            </p>
          ) : (
            <div className="space-y-4">
              {stats.popularPackages.map((item) => (
                <div
                  key={item.package}
                  className="flex items-center justify-between gap-4 border-b border-gray-100 pb-3 last:border-0"
                >
                  <div>
                    <p className="font-medium text-gray-800">
                      {item.package}
                    </p>
                    <p className="text-sm text-gray-500">
                      {item.totalBookings} bookings
                    </p>
                  </div>

                  <p className="whitespace-nowrap font-semibold text-[#173D32]">
                    {formatMoney(item.totalBookingValue)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AdminStats;
