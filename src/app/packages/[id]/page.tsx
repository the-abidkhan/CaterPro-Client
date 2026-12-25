
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import toast from "react-hot-toast";

type MenuItem = {
  id: string;
  name: string;
  image?: string;
  description: string;
  category: string;
};

type PackageManager = {
  id: string;
  name?: string;
  email?: string;
  image?: string;
  phone?: string;
};

type CateringPackage = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  minGuests: number;
  image?: string;
  additionalInfo?: string;
  menuItems?: MenuItem[];
  manager?: PackageManager | null;
};

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

const PackageDetailsPage = () => {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [selectedPackage, setSelectedPackage] =
    useState<CateringPackage | null>(null);

  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);

  const [bookingData, setBookingData] = useState({
    event: "",
    date: "",
    location: "",
    guests: "",
    specialRequirements: "",
  });

  useEffect(() => {
    const fetchPackage = async () => {
      try {
        const response = await fetch(`${API_URL}/api/packages/${id}`);
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Unable to load package");
        }

        setSelectedPackage(result.data);
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "Unable to load package"
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchPackage();
    }
  }, [id]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setBookingData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleBooking = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!selectedPackage) return;

    const guests = Number(bookingData.guests);

    if (guests < selectedPackage.minGuests) {
      toast.error(
        `Minimum ${selectedPackage.minGuests} guests required`
      );
      return;
    }

    try {
      setBookingLoading(true);

      const response = await fetch(`${API_URL}/api/bookings`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          event: bookingData.event.trim(),
          package: selectedPackage.name,
          date: bookingData.date,
          location: bookingData.location.trim(),
          guests,
          specialRequirements: bookingData.specialRequirements.trim(),
        }),
      });

      const result = await response.json();

      if (response.status === 401) {
        toast.error("Please login to submit a booking request");
        router.push("/login");
        return;
      }

      if (!response.ok) {
        throw new Error(result.message || "Unable to submit booking");
      }

      toast.success("Booking request submitted successfully!");
      router.push("/dashboard/customer/bookings");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to submit booking"
      );
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="packages-section">
          <div className="container">
            <p>Loading package details...</p>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (!selectedPackage) {
    return (
      <>
        <Navbar />
        <main className="packages-section">
          <div className="container">
            <h2>Package not found</h2>
            <Link href="/packages" className="view-all">
              ← Back to Packages
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const manager = selectedPackage.manager;

  return (
    <>
      <Navbar />

      <main>
        <section className="packages-section">
          <div className="container">
            <Link href="/packages" className="view-all">
              ← Back to Packages
            </Link>

            <div className="package-card" style={{ marginTop: "30px" }}>
              <div className="package-image">
                <img
                  src={
                    selectedPackage.image ||
                    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1200"
                  }
                  alt={selectedPackage.name}
                  style={{
                    width: "100%",
                    height: "450px",
                    objectFit: "cover",
                  }}
                />
              </div>

              <div className="package-info">
                <p className="section-label">
                  {selectedPackage.category.toUpperCase()}
                </p>

                <h2>{selectedPackage.name}</h2>

                <p>{selectedPackage.description}</p>

                <div style={{ marginTop: "20px" }}>
                  <p>
                    <strong>Price:</strong>{" "}
                    ৳{selectedPackage.price.toLocaleString()} / guest
                  </p>

                  <p style={{ marginTop: "8px" }}>
                    <strong>Minimum Guests:</strong>{" "}
                    {selectedPackage.minGuests}
                  </p>

                  <p style={{ marginTop: "8px" }}>
                    <strong>Minimum Package Cost:</strong>{" "}
                    ৳
                    {(
                      selectedPackage.price * selectedPackage.minGuests
                    ).toLocaleString()}
                  </p>
                </div>

                {selectedPackage.additionalInfo && (
                  <div style={{ marginTop: "24px" }}>
                    <h3>Additional Information</h3>
                    <p>{selectedPackage.additionalInfo}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Manager Information */}
            <div
              className="package-card"
              style={{ marginTop: "35px", padding: "30px" }}
            >
              <div className="package-info">
                <p className="section-label">PACKAGE PROVIDER</p>
                <h2>Manager Information</h2>

                {manager ? (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "20px",
                      flexWrap: "wrap",
                      marginTop: "20px",
                    }}
                  >
                    <img
                      src={
                        manager.image ||
                        "https://ui-avatars.com/api/?name=Manager&background=173D32&color=fff"
                      }
                      alt={manager.name || "Manager"}
                      style={{
                        width: "85px",
                        height: "85px",
                        borderRadius: "50%",
                        objectFit: "cover",
                      }}
                    />

                    <div>
                      <h3>{manager.name || "CaterPro Manager"}</h3>

                      {manager.email && (
                        <p style={{ marginTop: "8px" }}>
                          <strong>Email:</strong> {manager.email}
                        </p>
                      )}

                      {manager.phone && (
                        <p style={{ marginTop: "6px" }}>
                          <strong>Phone:</strong> {manager.phone}
                        </p>
                      )}
                    </div>
                  </div>
                ) : (
                  <p style={{ marginTop: "15px" }}>
                    Manager information is not available yet.
                  </p>
                )}
              </div>
            </div>

            {/* Package Menu */}
            <div style={{ marginTop: "50px" }}>
              <p className="section-label">WHAT'S INCLUDED</p>
              <h2>Package Menu</h2>

              {!selectedPackage.menuItems ||
              selectedPackage.menuItems.length === 0 ? (
                <p style={{ marginTop: "16px" }}>
                  Menu information is not available yet.
                </p>
              ) : (
                <div className="package-grid" style={{ marginTop: "24px" }}>
                  {selectedPackage.menuItems.map((item, index) => (
                    <article className="package-card" key={item.id || index}>
                      {item.image && (
                        <div className="package-image">
                          <img
                            src={item.image}
                            alt={item.name}
                            style={{
                              width: "100%",
                              height: "220px",
                              objectFit: "cover",
                            }}
                          />
                        </div>
                      )}

                      <div className="package-info">
                        <span className="section-label">
                          {item.category.toUpperCase()}
                        </span>

                        <h3>{item.name}</h3>
                        <p>{item.description}</p>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>

            {/* Booking Form */}
            <div
              id="booking"
              className="package-card"
              style={{ marginTop: "50px", padding: "30px" }}
            >
              <div className="package-info">
                <p className="section-label">BOOK THIS PACKAGE</p>
                <h2>Request Your Event Booking</h2>
                <p>
                  Submit your event details. Our manager will review your
                  booking request.
                </p>

                <form
                  onSubmit={handleBooking}
                  className="create-package-form"
                  style={{ marginTop: "25px" }}
                >
                  <div className="package-form-group">
                    <label htmlFor="event">Event Name / Type</label>
                    <input
                      id="event"
                      name="event"
                      value={bookingData.event}
                      onChange={handleChange}
                      placeholder="Example: Wedding Reception"
                      required
                    />
                  </div>

                  <div className="package-form-group">
                    <label htmlFor="date">Event Date</label>
                    <input
                      id="date"
                      name="date"
                      type="date"
                      min={new Date().toISOString().split("T")[0]}
                      value={bookingData.date}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="package-form-group">
                    <label htmlFor="location">Event Location</label>
                    <input
                      id="location"
                      name="location"
                      value={bookingData.location}
                      onChange={handleChange}
                      placeholder="Enter event venue and address"
                      required
                    />
                  </div>

                  <div className="package-form-group">
                    <label htmlFor="guests">Expected Guests</label>
                    <input
                      id="guests"
                      name="guests"
                      type="number"
                      min={selectedPackage.minGuests}
                      value={bookingData.guests}
                      onChange={handleChange}
                      placeholder={`Minimum ${selectedPackage.minGuests} guests`}
                      required
                    />
                  </div>

                  <div className="package-form-group package-description-group">
                    <label htmlFor="specialRequirements">
                      Special Requirements (Optional)
                    </label>
                    <textarea
                      id="specialRequirements"
                      name="specialRequirements"
                      rows={4}
                      value={bookingData.specialRequirements}
                      onChange={handleChange}
                      placeholder="Food preferences or other requests..."
                    />
                  </div>

                  {bookingData.guests &&
                    Number(bookingData.guests) >= selectedPackage.minGuests && (
                      <div style={{ marginBottom: "20px" }}>
                        <strong>Estimated Amount: </strong>
                        ৳
                        {(
                          selectedPackage.price * Number(bookingData.guests)
                        ).toLocaleString()}
                        <p style={{ fontSize: "13px", marginTop: "5px" }}>
                          Final amount will be calculated by the server.
                        </p>
                      </div>
                    )}

                  <button
                    type="submit"
                    className="primary-button"
                    disabled={bookingLoading}
                  >
                    {bookingLoading
                      ? "Submitting..."
                      : "Submit Booking Request"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default PackageDetailsPage;
