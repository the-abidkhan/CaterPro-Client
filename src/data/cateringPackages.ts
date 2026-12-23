export type CateringPackage = {
  id: string;
  name: string;
  category: string;
  price: number;
  minGuests: number;
  description: string;
  status: "Active" | "Inactive";
};

export const defaultPackages: CateringPackage[] = [
  {
    id: "wedding",
    name: "Luxury Wedding",
    category: "Wedding",
    price: 1200,
    minGuests: 100,
    description: "Premium wedding catering service.",
    status: "Active",
  },
  {
    id: "corporate",
    name: "Corporate Catering",
    category: "Corporate",
    price: 800,
    minGuests: 30,
    description: "Professional corporate event catering.",
    status: "Active",
  },
  {
    id: "birthday",
    name: "Birthday Party",
    category: "Birthday",
    price: 650,
    minGuests: 20,
    description: "Special catering for birthday celebrations.",
    status: "Active",
  },
  {
    id: "outdoor",
    name: "Outdoor Catering",
    category: "Outdoor",
    price: 900,
    minGuests: 50,
    description: "Outdoor event catering service.",
    status: "Inactive",
  },
];

export const getStoredPackages = (): CateringPackage[] => {
  if (typeof window === "undefined") {
    return defaultPackages;
  }

  try {
    const savedPackages = localStorage.getItem("caterpro_packages");

    if (!savedPackages) {
      return defaultPackages;
    }

    return JSON.parse(savedPackages) as CateringPackage[];
  } catch {
    return defaultPackages;
  }
};


export const savePackages = (packages: CateringPackage[]) => {
  localStorage.setItem("caterpro_packages", JSON.stringify(packages));
  window.dispatchEvent(new Event("caterpro-data-updated"));
};
