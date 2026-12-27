
import { useState } from "react";

export default function AddressDetails({ onSave }) {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    pincode: "",
    house: "",
    area: "",
    landmark: "",
    city: "",
    state: "",
    addressType: "Home",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [coordinates, setCoordinates] = useState(null);
  const token = localStorage.getItem('token');
  console.log('token ', token);


  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function getCurrentLocation() {
    if (!navigator.geolocation) {
      setMessage("Geolocation is not supported by your browser.");
      return;
    }

    setLoading(true);
    setMessage("Detecting your location...");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        setCoordinates({ latitude, longitude });

        try {
          const url = new URL(
            "https://nominatim.openstreetmap.org/reverse"
          );

          url.search = new URLSearchParams({
            format: "jsonv2",
            lat: latitude,
            lon: longitude,
            addressdetails: "1",
          }).toString();

          const response = await fetch(url);

          if (!response.ok) {
            throw new Error("Unable to fetch address.");
          }

          const data = await response.json();
          const address = data.address || {};

          setFormData((prev) => ({
            ...prev,
            house: [
              address.house_number,
              address.road,
            ].filter(Boolean).join(", ") || prev.house,

            area:
              address.suburb ||
              address.neighbourhood ||
              address.residential ||
              prev.area,

            city:
              address.city ||
              address.town ||
              address.village ||
              address.municipality ||
              prev.city,

            state: address.state || prev.state,

            pincode: address.postcode || prev.pincode,
          }));

          setMessage(
            "Location detected! Please verify your address details."
          );
        } catch (error) {
          setMessage(
            "Location detected, but address lookup failed. Please enter your address manually."
          );
        } finally {
          setLoading(false);
        }
      },
      (error) => {
        setLoading(false);

        if (error.code === 1) {
          setMessage("Please allow location permission in your browser.");
        } else {
          setMessage("Unable to detect location. Please try again.");
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
      }
    );
  }


  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("Saving your address...");

      // Get the JWT token saved during login
      const token = localStorage.getItem("token");
      console.log('token ',token);
      

      if (!token) {
        throw new Error("Please login before saving your address.");
      }
      console.log(localStorage.getItem('token'))
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/addresses`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify({
            ...formData,
            coordinates,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save address");
      }

      setMessage("Address saved successfully!");

      console.log("Saved Address:", data.address);

    } catch (error) {
      setMessage(error.message);

    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 transition";

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">

      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <p className="text-sm text-emerald-700 font-semibold mb-2">
            AGRI E-COMMERCE
          </p>

          <h1 className="text-3xl font-bold text-gray-900">
            Delivery Address
          </h1>

          <p className="text-gray-500 mt-2">
            Add your details to receive your order at your doorstep.
          </p>
        </div>

        {/* Main Form */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">

          <form onSubmit={handleSubmit}>

            {/* Current Location */}
            <button
              type="button"
              onClick={getCurrentLocation}
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 border-2 border-dashed border-emerald-300 bg-emerald-50 text-emerald-700 font-semibold py-4 rounded-xl hover:bg-emerald-100 transition disabled:opacity-60"
            >
              <span className="text-xl">📍</span>
              {loading ? "Detecting Location..." : "Use Current Location"}
            </button>

            {message && (
              <p className="text-sm text-gray-600 mt-3">
                {message}
              </p>
            )}

            <div className="flex items-center gap-4 my-7">
              <div className="h-px bg-gray-200 flex-1"></div>
              <span className="text-sm text-gray-400">
                OR ENTER ADDRESS MANUALLY
              </span>
              <div className="h-px bg-gray-200 flex-1"></div>
            </div>

            {/* Personal Details */}
            <h2 className="text-lg font-bold text-gray-900 mb-5">
              Personal Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium mb-2">
                  Full Name *
                </label>

                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Mobile Number *
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  pattern="[0-9]{10}"
                  maxLength="10"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  PIN Code *
                </label>

                <input
                  type="text"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  placeholder="Enter PIN code"
                  pattern="[0-9]{6}"
                  maxLength="6"
                  className={inputClass}
                  required
                />
              </div>

            </div>

            {/* Address Details */}
            <h2 className="text-lg font-bold text-gray-900 mt-8 mb-5">
              Address Information
            </h2>

            <div className="space-y-5">

              <div>
                <label className="block text-sm font-medium mb-2">
                  House / Flat / Building *
                </label>

                <input
                  type="text"
                  name="house"
                  value={formData.house}
                  onChange={handleChange}
                  placeholder="House number, building name"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Area / Street / Locality *
                </label>

                <input
                  type="text"
                  name="area"
                  value={formData.area}
                  onChange={handleChange}
                  placeholder="Enter area or street"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Landmark (Optional)
                </label>

                <input
                  type="text"
                  name="landmark"
                  value={formData.landmark}
                  onChange={handleChange}
                  placeholder="Nearby landmark"
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                <div>
                  <label className="block text-sm font-medium mb-2">
                    City *
                  </label>

                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Enter city"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    State *
                  </label>

                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    placeholder="Enter state"
                    className={inputClass}
                    required
                  />
                </div>

              </div>
            </div>

            {/* Address Type */}
            <h2 className="text-lg font-bold text-gray-900 mt-8 mb-5">
              Save Address As
            </h2>

            <div className="flex flex-wrap gap-3">

              {["Home", "Work", "Other"].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      addressType: type,
                    }))
                  }
                  className={`px-6 py-3 rounded-lg border font-medium transition ${formData.addressType === type
                    ? "bg-emerald-600 text-white border-emerald-600"
                    : "bg-white text-gray-600 border-gray-300 hover:border-emerald-500"
                    }`}
                >
                  {type === "Home" && "🏠"}
                  {type === "Work" && "💼"}
                  {type === "Other" && "📍"}
                  {" "}{type}
                </button>
              ))}

            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-9 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-semibold py-4 rounded-xl transition"
            >
              {loading ? "Saving..." : "Save Address"}
            </button>

          </form>
        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          Your delivery address will be used for order delivery.
        </p>

        <p className="text-center text-xs text-gray-400 mt-2">
          Location lookup powered by OpenStreetMap contributors.
        </p>

      </div>
    </div>
  );
}
