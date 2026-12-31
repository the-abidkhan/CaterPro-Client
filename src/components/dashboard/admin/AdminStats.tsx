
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
  popularPackages: {
    package: string;
    totalBookings: number;
    totalBookingValue: number;
  }[];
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

        if (!response.ok || !result.success || !result.data) {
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
    `৳${Number(amount || 0).toLocaleString("en-BD")}`;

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
    { title: "Total Bookings", value: stats.bookings.total },
    { title: "Total Packages", value: stats.packages.total },
    { title: "Pending Bookings", value: stats.bookings.pending },
    { title: "Confirmed Bookings", value: stats.bookings.confirmed },
    { title: "Completed Events", value: stats.bookings.completed },
    {
      title: "Completed Awaiting Payment",
      value: stats.bookings.completedAwaitingPayment,
    },
    { title: "Active Packages", value: stats.packages.active },
    {
      title: "Total Paid Revenue",
      value: formatMoney(stats.revenue.totalPaid),
    },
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
        <div className="rounded-xl border border-[#e8e3d9] bg-white p-6 shadow-sm">
          <h3 className="mb-5 text-xl font-bold text-[#173D32]">
            Booking Status Distribution
          </h3>

          {stats.bookings.statusDistribution.length === 0 ? (
            <p className="text-sm text-gray-500">
              No booking data available.
            </p>
          ) : (
            <div className="space-y-4">
              {stats.bookings.statusDistribution.map((item) => (
                <div
                  key={item.status}
                  className="flex items-center justify-between border-b border-gray-100 pb-3"
                >
                  <span className="font-medium text-gray-700">
                    {item.status}
                  </span>
                  <span className="font-bold text-[#173D32]">
                    {item.count}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-xl border border-[#e8e3d9] bg-white p-6 shadow-sm">
          <h3 className="mb-5 text-xl font-bold text-[#173D32]">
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
                  className="border-b border-gray-100 pb-4 last:border-0"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-semibold text-[#173D32]">
                      {item.package}
                    </h4>
                    <span className="text-sm text-gray-500">
                      {item.totalBookings} bookings
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-gray-600">
                    Booking value: {formatMoney(item.totalBookingValue)}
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
