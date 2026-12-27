
import { useEffect, useState } from "react";

export default function MyAddresses() {
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchAddresses() {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/addresses`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to fetch addresses");
      }

      setAddresses(data.addresses);

    } catch (error) {
      setError(error.message);

    } finally {
      setLoading(false);
    }
  }

  async function deleteAddress(id) {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/addresses/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      // Remove deleted address from frontend
      setAddresses((prev) =>
        prev.filter((address) => address._id !== id)
      );

    } catch (error) {
      setError(error.message);
    }
  }

  useEffect(() => {
    fetchAddresses();
  }, []);

  if (loading) {
    return <p className="p-6">Loading addresses...</p>;
  }

  return (
    <div className="max-w-3xl mx-auto p-6">

      <h1 className="text-2xl font-bold mb-6">
        My Saved Addresses
      </h1>

      {error && (
        <p className="text-red-600 mb-4">{error}</p>
      )}

      {addresses.length === 0 ? (
        <p>No addresses saved yet.</p>
      ) : (
        <div className="space-y-4">

          {addresses.map((address) => (
            <div
              key={address._id}
              className="border rounded-xl p-5 shadow-sm"
            >
              <div className="flex justify-between items-start">

                <div>
                  <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm">
                    {address.addressType}
                  </span>

                  <h2 className="font-bold mt-3">
                    {address.fullName}
                  </h2>

                  <p className="text-gray-600 mt-1">
                    {address.house}, {address.area}
                  </p>

                  <p className="text-gray-600">
                    {address.landmark && `${address.landmark}, `}
                    {address.city}, {address.state} - {address.pincode}
                  </p>

                  <p className="text-gray-600 mt-1">
                    Mobile: {address.phone}
                  </p>
                </div>

                <button
                  onClick={() => deleteAddress(address._id)}
                  className="text-red-600 hover:text-red-800"
                >
                  Delete
                </button>

              </div>
            </div>
          ))}

        </div>
      )}

    </div>
  );
}
