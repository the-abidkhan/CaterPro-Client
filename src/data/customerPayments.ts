
export type CustomerPayment = {
  id: string;
  bookingId: string;
  customer: string;
  event: string;
  date: string;
  amount: number;
  method: string;
  status: "Paid" | "Pending";
};

const PAYMENT_STORAGE_KEY = "caterpro_customer_payments";

export const getStoredPayments = (): CustomerPayment[] => {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const savedPayments = localStorage.getItem(PAYMENT_STORAGE_KEY);

    if (!savedPayments) {
      return [];
    }

    return JSON.parse(savedPayments) as CustomerPayment[];
  } catch {
    return [];
  }
};

export const savePayments = (payments: CustomerPayment[]) => {
  localStorage.setItem(
    PAYMENT_STORAGE_KEY,
    JSON.stringify(payments)
  );

  window.dispatchEvent(new Event("caterpro-data-updated"));
};
