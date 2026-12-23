
export type ManagerBooking = {
  id: string;
  customer: string;
  event: string;
  package: string;
  date: string;
  guests: number;
  status: "Pending" | "Confirmed" | "Rejected";
  eventStatus?: "Confirmed" | "Preparation" | "In Progress" | "Completed";
};

export const defaultBookings: ManagerBooking[] = [
  {
    id: "CP-2001",
    customer: "Rahim Ahmed",
    event: "Wedding Reception",
    package: "Luxury Wedding",
    date: "January 15, 2027",
    guests: 250,
    status: "Pending",
  },
  {
    id: "CP-2002",
    customer: "Nusrat Jahan",
    event: "Birthday Celebration",
    package: "Birthday Party",
    date: "January 22, 2027",
    guests: 80,
    status: "Confirmed",
    eventStatus: "Preparation",
  },
  {
    id: "CP-2003",
    customer: "Tanvir Hasan",
    event: "Corporate Meeting",
    package: "Corporate Catering",
    date: "February 05, 2027",
    guests: 120,
    status: "Pending",
  },
  {
    id: "CP-2004",
    customer: "Sadia Islam",
    event: "Family Gathering",
    package: "Private Party",
    date: "February 12, 2027",
    guests: 60,
    status: "Rejected",
  },
];

export const getStoredBookings = (): ManagerBooking[] => {
  if (typeof window === "undefined") {
    return defaultBookings;
  }

  try {
    const savedBookings = localStorage.getItem("caterpro_manager_bookings");

    if (!savedBookings) {
      return defaultBookings;
    }

    return JSON.parse(savedBookings) as ManagerBooking[];
  } catch {
    return defaultBookings;
  }
};


export const saveBookings = (bookings: ManagerBooking[]) => {
  localStorage.setItem(
    "caterpro_manager_bookings",
    JSON.stringify(bookings)
  );

  window.dispatchEvent(new Event("caterpro-data-updated"));
};

