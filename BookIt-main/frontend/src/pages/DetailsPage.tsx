import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { API_BASE } from "../config";

const BookingSummary = ({
  subtotal,
  taxes,
  total,
}: {
  subtotal: number;
  taxes: number;
  total: number;
}) => (
  <div className="border border-gray-200 rounded-lg p-6 space-y-4">
    <div className="flex justify-between">
      <span>Subtotal</span>
      <span className="font-semibold">₹{subtotal}</span>
    </div>
    <div className="flex justify-between">
      <span>Taxes</span>
      <span className="font-semibold">₹{taxes}</span>
    </div>
    <hr />
    <div className="flex justify-between text-lg font-bold">
      <span>Total</span>
      <span>₹{total}</span>
    </div>
  </div>
);

const DetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [experience, setExperience] = useState<any | null>(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExperience = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const res = await axios.get(`${API_BASE}/api/experiences/${id}`);
        setExperience(res.data);
        // Pre-select the first available date/time if present
        if (res.data?.availability?.length > 0) {
          setSelectedDate(res.data.availability[0].date);
          if (res.data.availability[0].slots?.length > 0) {
            setSelectedTime(res.data.availability[0].slots[0].time);
          }
        }
      } catch (err) {
        console.error("Error fetching experience:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchExperience();
  }, [id]);

  const handleConfirm = () => {
    if (!experience) return;
    const subtotal = experience.price;
    const taxes = Math.round(subtotal * 0.06);
    const total = subtotal + taxes;

    navigate("/checkout", {
      state: {
        experienceId: experience._id,
        experience: experience.title,
        date: selectedDate,
        time: selectedTime,
        qty: 1,
        subtotal,
        taxes,
        total,
      },
    });
  };

  if (loading || !experience) {
    return (
      <div className="text-center p-12">Loading experience details...</div>
    );
  }

  const taxes = Math.round(experience.price * 0.06);
  const total = experience.price + taxes;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="md:col-span-2 space-y-6">
        <img
          src={experience.imageUrl}
          alt={experience.title}
          className="w-full h-96 object-cover rounded-xl"
        />
        <h1 className="text-4xl font-bold">{experience.title}</h1>
        <p className="text-gray-600 text-lg">{experience.description}</p>

        <div className="space-y-3">
          <h3 className="text-xl font-semibold">Choose date</h3>
          <div className="flex gap-3">
            {experience.availability.map((dateEntry: any) => (
              <button
                key={dateEntry.date}
                onClick={() => setSelectedDate(dateEntry.date)}
                className={`px-4 py-2 rounded-lg border ${
                  selectedDate === dateEntry.date
                    ? "bg-primary-yellow border-yellow-500 font-semibold"
                    : "bg-white border-gray-300"
                }`}
              >
                {new Date(dateEntry.date).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-semibold">Choose time</h3>
          <p className="text-sm text-gray-500">
            All times are in IST (GMT +5:30)
          </p>
          <div className="flex gap-3">
            {experience.availability
              .find((d: any) => d.date === selectedDate)
              ?.slots.map((slot: any) => (
                <button
                  key={slot.time}
                  onClick={() => setSelectedTime(slot.time)}
                  disabled={slot.availableSlots === 0}
                  className={`px-4 py-2 rounded-lg border relative ${
                    slot.availableSlots === 0
                      ? "bg-gray-100 text-gray-400"
                      : selectedTime === slot.time
                      ? "bg-primary-yellow border-yellow-500 font-semibold"
                      : "bg-white border-gray-300"
                  }`}
                >
                  {slot.time}
                  {slot.availableSlots === 0 ? (
                    <span className="text-xs bg-gray-300 px-1 rounded-full">
                      Sold out
                    </span>
                  ) : slot.availableSlots < 5 ? (
                    <span className="text-xs text-red-500 absolute -top-2 -right-2 bg-white px-1 rounded-full">
                      {slot.availableSlots} left
                    </span>
                  ) : null}
                </button>
              ))}
          </div>
        </div>
      </div>

      <div className="md:col-span-1">
        <div className="sticky top-28 space-y-6">
          <BookingSummary
            subtotal={experience.price}
            taxes={taxes}
            total={total}
          />
          <button
            onClick={handleConfirm}
            className="w-full bg-yellow-400 text-black font-semibold text-lg py-3 rounded-lg hover:bg-yellow-500"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default DetailsPage;
