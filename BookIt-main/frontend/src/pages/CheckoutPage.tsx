import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import { API_BASE } from "../config";

const CheckoutPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { state } = location;

  // Prefill state from DetailsPage
  const bookingDetails = state || null;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleApplyPromo = async () => {
    if (!promoCode || !bookingDetails) return;
    try {
      const res = await axios.post(`${API_BASE}/api/promo/validate`, {
        promoCode,
        subtotal: bookingDetails.subtotal,
      });
      setDiscount(res.data.discount || 0);
    } catch (err: any) {
      alert(err.response?.data?.message || "Invalid promo code");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingDetails) {
      alert("No booking details provided.");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        experienceId: bookingDetails.experienceId,
        name,
        email,
        date: bookingDetails.date,
        time: bookingDetails.time,
        qty: bookingDetails.qty,
        total: bookingDetails.total - discount,
      };

      const res = await axios.post(`${API_BASE}/api/bookings`, payload);

      navigate("/confirmation", { state: { refId: res.data.bookingRef } });
    } catch (err: any) {
      alert(err.response?.data?.message || "Booking failed");
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 md:grid-cols-3 gap-8"
    >
      {/* Left Column: Form */}
      <div className="md:col-span-2 space-y-6">
        <h1 className="text-3xl font-bold">Checkout</h1>

        <div className="bg-gray-50 border border-gray-200 p-6 rounded-lg space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="full-name"
                className="block text-sm font-medium text-gray-700"
              >
                Full name
              </label>
              <input
                type="text"
                id="full-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="mt-1 block w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-yellow"
                placeholder="Your name"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="mt-1 block w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-yellow"
                placeholder="test@test.com"
              />
            </div>
          </div>
          <div className="flex items-end gap-2">
            <div className="flex-grow">
              <label
                htmlFor="promo-code"
                className="block text-sm font-medium text-gray-700"
              >
                Promo code
              </label>
              <input
                type="text"
                id="promo-code"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                className="mt-1 block w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-yellow"
                placeholder="Enter promo code"
              />
            </div>
            <button
              type="button"
              onClick={handleApplyPromo}
              className="bg-gray-800 text-white font-semibold px-6 py-3 rounded-lg"
            >
              Apply
            </button>
          </div>
          <div className="flex items-center">
            <input
              type="checkbox"
              id="terms"
              required
              className="h-4 w-4 text-primary-yellow border-gray-300 rounded focus:ring-primary-yellow"
            />
            <label htmlFor="terms" className="ml-2 block text-sm text-gray-700">
              I agree to the terms and safety policy
            </label>
          </div>
        </div>
      </div>

      {/* Right Column: Summary */}
      <div className="md:col-span-1">
        <div className="sticky top-28 space-y-6">
          {bookingDetails ? (
            <>
              <div className="border border-gray-200 rounded-lg p-6 space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Experience</span>
                  <span className="font-semibold">
                    {bookingDetails.experience}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date</span>
                  <span className="font-semibold">{bookingDetails.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Time</span>
                  <span className="font-semibold">{bookingDetails.time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Qty</span>
                  <span className="font-semibold">{bookingDetails.qty}</span>
                </div>
                <hr />
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold">
                    ₹{bookingDetails.subtotal}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Taxes</span>
                  <span className="font-semibold">₹{bookingDetails.taxes}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span>-₹{discount}</span>
                  </div>
                )}
                <hr />
                <div className="flex justify-between text-xl font-bold">
                  <span>Total</span>
                  <span>₹{bookingDetails.total - discount}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full ${
                  loading ? "opacity-60" : ""
                } bg-yellow-400 text-black font-semibold text-lg py-3 rounded-lg hover:bg-yellow-500`}
              >
                {loading ? "Processing..." : "Pay and Confirm"}
              </button>
            </>
          ) : (
            <div className="text-center p-6">No booking details provided.</div>
          )}
        </div>
      </div>
    </form>
  );
};

export default CheckoutPage;
