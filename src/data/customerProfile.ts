
export type CustomerProfileData = {
  name: string;
  email: string;
  phone: string;
  location: string;
};

const PROFILE_STORAGE_KEY = "caterpro_customer_profile";

export const defaultCustomerProfile: CustomerProfileData = {
  name: "Rahim Ahmed",
  email: "rahim@example.com",
  phone: "01800000000",
  location: "Narayanganj, Bangladesh",
};

export const getStoredCustomerProfile = (): CustomerProfileData => {
  if (typeof window === "undefined") {
    return defaultCustomerProfile;
  }

  try {
    const savedProfile = localStorage.getItem(PROFILE_STORAGE_KEY);

    if (!savedProfile) {
      return defaultCustomerProfile;
    }

    return {
      ...defaultCustomerProfile,
      ...JSON.parse(savedProfile),
    };
  } catch {
    return defaultCustomerProfile;
  }
};

export const saveCustomerProfile = (profile: CustomerProfileData) => {
  localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));

  window.dispatchEvent(new Event("caterpro-data-updated"));
};
